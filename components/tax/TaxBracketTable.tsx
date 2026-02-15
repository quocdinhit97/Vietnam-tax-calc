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
import { getNewTaxBrackets } from '@/lib/tax';

export function TaxBracketTable() {
    const brackets = getNewTaxBrackets();

    const formatIncome = (from: number, to: number | null) => {
        if (to === null) {
            return `Trên ${(from / 1_000_000).toFixed(0)} triệu`;
        }
        if (from === 0) {
            return `Đến ${(to / 1_000_000).toFixed(0)} triệu`;
        }
        return `Trên ${(from / 1_000_000).toFixed(0)} - ${(to / 1_000_000).toFixed(0)} triệu`;
    };

    return (
        <Card className="bg-gradient-to-br from-gray-900 to-gray-800 text-white border-gray-700">
            <CardHeader>
                <div className="flex items-center justify-between">
                    <CardTitle className="text-lg text-white">
                        Biểu thuế lũy tiến 7 bậc (Dự kiến 2026)
                    </CardTitle>
                    <span className="text-xs bg-green-600 px-2 py-1 rounded-full">
                        Đơn vị: Triệu VND
                    </span>
                </div>
            </CardHeader>
            <CardContent>
                <div className="overflow-x-auto">
                    <Table>
                        <TableHeader>
                            <TableRow className="border-gray-700 hover:bg-gray-800/50">
                                <TableHead className="text-white font-semibold">Bậc</TableHead>
                                <TableHead className="text-white font-semibold">
                                    Thu nhập tính thuế/tháng
                                </TableHead>
                                <TableHead className="text-white font-semibold text-right">
                                    Thuế suất
                                </TableHead>
                                <TableHead className="text-white font-semibold text-right">
                                    Công thức nhanh
                                </TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {brackets.map((bracket) => (
                                <TableRow
                                    key={bracket.level}
                                    className="border-gray-700 hover:bg-gray-800/50 transition-colors"
                                >
                                    <TableCell className="font-semibold text-green-400">
                                        {bracket.level}
                                    </TableCell>
                                    <TableCell className="text-gray-200">
                                        {formatIncome(bracket.from, bracket.to)}
                                    </TableCell>
                                    <TableCell className="text-right font-semibold text-green-400">
                                        {(bracket.rate * 100).toFixed(0)}%
                                    </TableCell>
                                    <TableCell className="text-right text-gray-300 font-mono text-sm">
                                        {bracket.quickFormula}
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
                <p className="text-xs text-gray-400 mt-4 italic">
                    * Bảng này dựa trên dự kiến quy định mới từ 1/7/2026
                </p>
            </CardContent>
        </Card>
    );
}
