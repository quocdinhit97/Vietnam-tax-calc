'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Minus, Plus, Settings } from 'lucide-react';
import type { TaxInput } from '@/types';
import { formatNumber, parseVND } from '@/lib/utils';
import { useState } from 'react';

// Zod schema for form validation
const taxInputSchema = z.object({
    salaryType: z.enum(['gross', 'net']),
    monthlyIncome: z.number().positive('Thu nhập phải lớn hơn 0'),
    dependents: z.number().min(0, 'Số người phụ thuộc không được âm'),
    region: z.enum(['I', 'II', 'III', 'IV']),
    hasInsurance: z.boolean(),
});

interface TaxInputFormProps {
    onCalculate: (input: TaxInput) => void;
    defaultValues?: Partial<TaxInput>;
}

export function TaxInputForm({ onCalculate, defaultValues }: TaxInputFormProps) {
    const [incomeDisplay, setIncomeDisplay] = useState(
        defaultValues?.monthlyIncome ? formatNumber(defaultValues.monthlyIncome) : '35000000'
    );

    const {
        register,
        handleSubmit,
        formState: { errors },
        setValue,
        watch,
    } = useForm<TaxInput>({
        resolver: zodResolver(taxInputSchema),
        defaultValues: {
            salaryType: defaultValues?.salaryType || 'gross',
            monthlyIncome: defaultValues?.monthlyIncome || 35_000_000,
            dependents: defaultValues?.dependents || 0,
            region: defaultValues?.region || 'I',
            hasInsurance: defaultValues?.hasInsurance ?? true,
        },
    });

    const salaryType = watch('salaryType');
    const dependents = watch('dependents');
    const hasInsurance = watch('hasInsurance');


    const handleIncomeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        const numericValue = parseVND(value);
        setIncomeDisplay(formatNumber(numericValue));
        setValue('monthlyIncome', numericValue);
    };

    const handleDependentsChange = (delta: number) => {
        const newValue = Math.max(0, dependents + delta);
        setValue('dependents', newValue);
    };

    const onSubmit = (data: TaxInput) => {
        onCalculate(data);
    };

    return (
        <Card className="w-full">
            <CardHeader className="bg-gradient-to-br from-green-50 to-emerald-50 border-b">
                <CardTitle className="text-lg font-semibold flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-green-600 flex items-center justify-center text-white text-sm">
                        <Settings width={16} height={16} />
                    </div>
                    Thông số nhập liệu
                </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 space-y-6">
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    {/* Salary Type Toggle */}
                    <div className="space-y-3">
                        <Label className="text-sm font-medium">Loại lương</Label>
                        <div className="flex gap-2">
                            <Button
                                type="button"
                                variant={salaryType === 'gross' ? 'default' : 'outline'}
                                className="flex-1"
                                onClick={() => setValue('salaryType', 'gross')}
                            >
                                Lương Gross
                            </Button>
                            <Button
                                type="button"
                                variant={salaryType === 'net' ? 'default' : 'outline'}
                                className="flex-1"
                                onClick={() => setValue('salaryType', 'net')}
                            >
                                Lương Net
                            </Button>
                        </div>
                    </div>

                    {/* Monthly Income */}
                    <div className="space-y-3">
                        <Label htmlFor="monthlyIncome" className="text-sm font-medium">
                            Thu nhập tháng (VND)
                        </Label>
                        <div className="relative">
                            <Input
                                id="monthlyIncome"
                                type="text"
                                value={incomeDisplay}
                                onChange={handleIncomeChange}
                                className="text-right text-lg font-semibold pr-12"
                                placeholder="0"
                            />
                            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
                                đ
                            </span>
                        </div>
                        {errors.monthlyIncome && (
                            <p className="text-sm text-red-500">{errors.monthlyIncome.message}</p>
                        )}
                    </div>

                    {/* Dependents Counter */}
                    <div className="space-y-3">
                        <Label className="text-sm font-medium">Số người phụ thuộc</Label>
                        <div className="flex items-center gap-3">
                            <Button
                                type="button"
                                variant="outline"
                                size="icon"
                                onClick={() => handleDependentsChange(-1)}
                                disabled={dependents === 0}
                                className="h-10 w-10"
                            >
                                <Minus className="h-4 w-4" />
                            </Button>
                            <div className="flex-1 text-center">
                                <div className="text-3xl font-bold text-green-600">{dependents}</div>
                                <div className="text-xs text-muted-foreground">người</div>
                            </div>
                            <Button
                                type="button"
                                variant="outline"
                                size="icon"
                                onClick={() => handleDependentsChange(1)}
                                className="h-10 w-10"
                            >
                                <Plus className="h-4 w-4" />
                            </Button>
                        </div>
                    </div>

                    {/* Region Selector */}
                    <div className="space-y-3">
                        <Label htmlFor="region" className="text-sm font-medium">
                            Vùng tối thiểu
                        </Label>
                        <Select
                            defaultValue={defaultValues?.region || 'I'}
                            onValueChange={(value) => setValue('region', value as any)}
                        >
                            <SelectTrigger id="region">
                                <SelectValue placeholder="Chọn vùng" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="I">Vùng I (Thành phố trực thuộc TW)</SelectItem>
                                <SelectItem value="II">Vùng II</SelectItem>
                                <SelectItem value="III">Vùng III</SelectItem>
                                <SelectItem value="IV">Vùng IV</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    {/* Insurance Toggle */}
                    <div className="flex items-center justify-between p-4 rounded-lg border bg-gray-50">
                        <div className="space-y-0.5">
                            <Label htmlFor="insurance" className="text-sm font-medium cursor-pointer">
                                Đóng bảo hiểm trên lương
                            </Label>
                            <p className="text-xs text-muted-foreground">
                                BHXH, BHYT, BHTN (10.5%)
                            </p>
                        </div>
                        <Switch
                            id="insurance"
                            checked={hasInsurance}
                            onCheckedChange={(checked) => setValue('hasInsurance', checked)}
                        />
                    </div>

                    {/* Submit Button */}
                    <Button type="submit" className="w-full h-12 text-base font-semibold" size="lg">
                        ⟳ Tính toán lại
                    </Button>
                </form>
            </CardContent>
        </Card>
    );
}
