'use client';

import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Minus, Plus, ArrowRight } from 'lucide-react';
import { formatVND, parseVND } from '@/lib/utils';
import { useState } from 'react';

const quickEntrySchema = z.object({
    salaryType: z.enum(['gross', 'net']),
    monthlyIncome: z.number().positive('Thu nhập phải lớn hơn 0').min(1000000, 'Thu nhập tối thiểu 1,000,000 VND'),
    dependents: z.number().min(0, 'Số người phụ thuộc không được âm').max(20, 'Số người phụ thuộc tối đa 20'),
    region: z.enum(['I', 'II', 'III', 'IV']),
    hasInsurance: z.boolean(),
});

type QuickEntryInput = z.infer<typeof quickEntrySchema>;

export default function HomePage() {
    const router = useRouter();
    const [incomeDisplay, setIncomeDisplay] = useState('35,000,000');

    const {
        register,
        handleSubmit,
        setValue,
        watch,
        formState: { errors },
    } = useForm<QuickEntryInput>({
        resolver: zodResolver(quickEntrySchema),
        defaultValues: {
            salaryType: 'gross',
            monthlyIncome: 35_000_000,
            dependents: 0,
            region: 'I',
            hasInsurance: true,
        },
    });

    const salaryType = watch('salaryType');
    const dependents = watch('dependents');
    const region = watch('region');
    const hasInsurance = watch('hasInsurance');

    const handleIncomeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const rawValue = e.target.value;
        const numericValue = parseVND(rawValue);
        setValue('monthlyIncome', numericValue, { shouldValidate: true });
        setIncomeDisplay(numericValue.toLocaleString('vi-VN'));
    };

    const handleDependentsChange = (delta: number) => {
        const newValue = Math.max(0, Math.min(20, dependents + delta));
        setValue('dependents', newValue, { shouldValidate: true });
    };

    const onSubmit = (data: QuickEntryInput) => {
        // Build query params
        const params = new URLSearchParams({
            income: data.monthlyIncome.toString(),
            type: data.salaryType,
            dependents: data.dependents.toString(),
            region: data.region,
            insurance: data.hasInsurance.toString(),
        });

        // Navigate to tax calculator with params
        router.push(`/result?${params.toString()}`);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 via-green-50/30 to-gray-50 flex items-center justify-center p-4">
            <div className="w-full max-w-2xl">
                {/* Header */}
                <div className="text-center mb-8 space-y-3">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-green-600 to-emerald-700 text-white text-3xl mb-4 shadow-lg">
                        💰
                    </div>
                    <h1 className="text-4xl font-bold text-gray-900">
                        Tính Thuế TNCN 2026 Nhanh Chóng
                    </h1>
                    <p className="text-lg text-muted-foreground max-w-xl mx-auto">
                        Nhập thông tin của bạn để xem so sánh thuế theo luật mới và cũ
                    </p>
                </div>

                {/* Main Card */}
                <Card className="shadow-2xl border-2">
                    <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50 border-b">
                        <CardTitle className="text-xl text-center">
                            Thông tin tính thuế
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="pt-6">
                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                            {/* Salary Type Toggle */}
                            <div className="space-y-2">
                                <Label className="text-base font-semibold">Loại lương</Label>
                                <div className="grid grid-cols-2 gap-3">
                                    <button
                                        type="button"
                                        onClick={() => setValue('salaryType', 'gross')}
                                        className={`p-4 rounded-xl border-2 font-semibold transition-all ${salaryType === 'gross'
                                            ? 'border-green-600 bg-green-50 text-green-900'
                                            : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
                                            }`}
                                    >
                                        Lương Gross
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setValue('salaryType', 'net')}
                                        className={`p-4 rounded-xl border-2 font-semibold transition-all ${salaryType === 'net'
                                            ? 'border-green-600 bg-green-50 text-green-900'
                                            : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
                                            }`}
                                    >
                                        Lương Net
                                    </button>
                                </div>
                            </div>

                            {/* Monthly Income */}
                            <div className="space-y-2">
                                <Label htmlFor="income" className="text-base font-semibold">
                                    Thu nhập tháng (VND)
                                </Label>
                                <div className="relative">
                                    <Input
                                        id="income"
                                        type="text"
                                        value={incomeDisplay}
                                        onChange={handleIncomeChange}
                                        className="h-14 text-lg font-semibold pr-16"
                                        placeholder="35,000,000"
                                        autoFocus
                                    />
                                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground font-medium">
                                        đ
                                    </span>
                                </div>
                                {errors.monthlyIncome && (
                                    <p className="text-sm text-red-600">{errors.monthlyIncome.message}</p>
                                )}
                            </div>

                            {/* Dependents Counter */}
                            <div className="space-y-2">
                                <Label className="text-base font-semibold">Số người phụ thuộc</Label>
                                <div className="flex items-center gap-4">
                                    <Button
                                        type="button"
                                        variant="outline"
                                        size="icon"
                                        onClick={() => handleDependentsChange(-1)}
                                        disabled={dependents === 0}
                                        className="h-12 w-12 rounded-xl"
                                    >
                                        <Minus className="h-5 w-5" />
                                    </Button>
                                    <div className="flex-1 text-center">
                                        <span className="text-4xl font-bold text-green-600">{dependents}</span>
                                        <p className="text-sm text-muted-foreground mt-1">người</p>
                                    </div>
                                    <Button
                                        type="button"
                                        variant="outline"
                                        size="icon"
                                        onClick={() => handleDependentsChange(1)}
                                        disabled={dependents === 20}
                                        className="h-12 w-12 rounded-xl"
                                    >
                                        <Plus className="h-5 w-5" />
                                    </Button>
                                </div>
                            </div>

                            {/* Region Selector */}
                            <div className="space-y-2">
                                <Label className="text-base font-semibold">Vùng tối thiểu</Label>
                                <Select value={region} onValueChange={(value: any) => setValue('region', value)}>
                                    <SelectTrigger className="h-14 text-base">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="I">Vùng I - 4,960,000 đ</SelectItem>
                                        <SelectItem value="II">Vùng II - 4,410,000 đ</SelectItem>
                                        <SelectItem value="III">Vùng III - 3,860,000 đ</SelectItem>
                                        <SelectItem value="IV">Vùng IV - 3,450,000 đ</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            {/* Insurance Toggle */}
                            <div className="flex items-center justify-between p-4 rounded-xl border-2 border-gray-200 bg-gray-50">
                                <div>
                                    <Label htmlFor="insurance" className="text-base font-semibold cursor-pointer">
                                        Đóng bảo hiểm trên lương
                                    </Label>
                                    <p className="text-sm text-muted-foreground mt-1">
                                        BHXH + BHYT + BHTN (10.5%)
                                    </p>
                                </div>
                                <Switch
                                    id="insurance"
                                    checked={hasInsurance}
                                    onCheckedChange={(checked) => setValue('hasInsurance', checked)}
                                />
                            </div>

                            {/* Submit Button */}
                            <Button
                                type="submit"
                                className="w-full h-14 text-lg font-bold bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 shadow-lg hover:shadow-xl transition-all"
                                size="lg"
                            >
                                Bắt đầu tính thuế
                                <ArrowRight className="ml-2 h-5 w-5" />
                            </Button>
                        </form>
                    </CardContent>
                </Card>

                {/* Footer Note */}
                <p className="text-center text-sm text-muted-foreground mt-6">
                    Công cụ tính toán dựa trên dự thảo luật thuế TNCN 2026
                </p>
            </div>
        </div>
    );
}
