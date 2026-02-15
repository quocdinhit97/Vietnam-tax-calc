'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { ComparisonResult } from '@/types';
import { formatVND } from '@/lib/utils';
import { TrendingUp, ArrowUpRight, ChartScatter } from 'lucide-react';

interface ComparisonCardsProps {
    comparison: ComparisonResult;
}

export function ComparisonCards({ comparison }: ComparisonCardsProps) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Old Regulation Card */}
            <Card className="relative overflow-hidden">
                <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            QUY ĐỊNH CŨ
                        </CardTitle>
                        <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center">
                            <ChartScatter className="w-6 h-6 text-green-600" />
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div>
                        <p className="text-xs text-muted-foreground mb-1">Lương thực lĩnh (Net)</p>
                        <p className="text-2xl font-bold text-gray-900">
                            {formatVND(comparison.old.netSalary)}
                        </p>
                    </div>
                    <div className="pt-3 border-t">
                        <p className="text-xs text-muted-foreground mb-1">Thuế TNCN phải nộp</p>
                        <p className="text-lg font-semibold text-red-600">
                            {formatVND(comparison.old.taxAmount)}
                        </p>
                    </div>
                </CardContent>
            </Card>

            {/* New 2026 Regulation Card - Highlighted */}
            <Card className="relative overflow-hidden border-2 border-green-500 bg-gradient-to-br from-green-50 to-emerald-50">
                <div className="absolute top-0 right-0 bg-green-600 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
                    MỚI
                </div>
                <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                        <CardTitle className="text-sm font-medium text-green-700">
                            QUY ĐỊNH 2026
                        </CardTitle>
                        <div className="w-8 h-8 rounded-full bg-green-600 flex items-center justify-center">
                            <TrendingUp className="w-4 h-4 text-white" />
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div>
                        <p className="text-xs text-green-700 mb-1">Lương thực lĩnh (Net)</p>
                        <p className="text-2xl font-bold text-green-900">
                            {formatVND(comparison.new.netSalary)}
                        </p>
                        {comparison.monthlySavings > 0 && (
                            <div className="mt-2 inline-flex items-center gap-1 bg-green-600 text-white text-xs font-semibold px-2 py-1 rounded-full">
                                <ArrowUpRight className="w-3 h-3" />
                                +{formatVND(comparison.monthlySavings)} đ/tháng
                            </div>
                        )}
                    </div>
                    <div className="pt-3 border-t border-green-200">
                        <p className="text-xs text-green-700 mb-1">Thuế TNCN phải nộp</p>
                        <p className="text-lg font-semibold text-green-800">
                            {formatVND(comparison.new.taxAmount)}
                        </p>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
