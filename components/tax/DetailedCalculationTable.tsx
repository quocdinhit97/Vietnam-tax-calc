'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import type { ComparisonResult } from '@/types';
import { formatVND } from '@/lib/utils';

interface DetailedCalculationTableProps {
    comparison: ComparisonResult;
}

export function DetailedCalculationTable({ comparison }: DetailedCalculationTableProps) {
    const rows = [
        {
            label: 'Lương Gross',
            old: comparison.old.grossSalary,
            new: comparison.new.grossSalary,
        },
        {
            label: 'Bảo hiểm (10.5%)',
            old: comparison.old.insurance,
            new: comparison.new.insurance,
        },
        {
            label: 'Giảm trừ bản thân',
            old: comparison.old.personalDeduction,
            new: comparison.new.personalDeduction,
        },
        {
            label: 'Giảm trừ NPT',
            old: comparison.old.dependentDeduction,
            new: comparison.new.dependentDeduction,
        },
        {
            label: 'Thu nhập tính thuế',
            old: comparison.old.taxableIncome,
            new: comparison.new.taxableIncome,
        },
        {
            label: 'Thuế TNCN tạm tính',
            old: comparison.old.taxAmount,
            new: comparison.new.taxAmount,
        },
        {
            label: 'Lương thực lĩnh (Net)',
            old: comparison.old.netSalary,
            new: comparison.new.netSalary,
            highlight: true,
        },
    ];

    return (
        <Card>
            <CardHeader>
                <CardTitle className="text-lg">Chi tiết tính toán (VND)</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="overflow-x-auto">
                    <Table>
                        <TableHeader>
                            <TableRow className="bg-gray-50">
                                <TableHead className="font-semibold">Khoản mục</TableHead>
                                <TableHead className="text-right font-semibold">Quy định cũ</TableHead>
                                <TableHead className="text-right font-semibold">Quy định mới</TableHead>
                                <TableHead className="text-right font-semibold">Chênh lệch</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {rows.map((row, index) => {
                                const difference = row.new - row.old;
                                const isPositive = difference > 0;
                                const isNegative = difference < 0;

                                return (
                                    <TableRow
                                        key={index}
                                        className={row.highlight ? 'bg-green-50 font-semibold' : ''}
                                    >
                                        <TableCell className="font-medium">{row.label}</TableCell>
                                        <TableCell className="text-right tabular-nums">
                                            {formatVND(row.old)}
                                        </TableCell>
                                        <TableCell className="text-right tabular-nums">
                                            {formatVND(row.new)}
                                        </TableCell>
                                        <TableCell
                                            className={`text-right tabular-nums font-semibold ${isPositive
                                                    ? 'text-green-600'
                                                    : isNegative
                                                        ? 'text-red-600'
                                                        : 'text-gray-500'
                                                }`}
                                        >
                                            {difference === 0
                                                ? '—'
                                                : `${isPositive ? '+' : ''}${formatVND(difference)}`}
                                        </TableCell>
                                    </TableRow>
                                );
                            })}
                        </TableBody>
                    </Table>
                </div>
            </CardContent>
        </Card>
    );
}
