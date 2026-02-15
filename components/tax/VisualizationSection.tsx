'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { ComparisonResult } from '@/types';
import { buildChartData } from '@/lib/tax';
import { formatVND } from '@/lib/utils';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
} from 'recharts';

interface VisualizationSectionProps {
    comparison: ComparisonResult;
}

export function VisualizationSection({ comparison }: VisualizationSectionProps) {
    const chartData = buildChartData(comparison);

    // Custom label renderer for values above bars
    const renderCustomBarLabel = (props: any) => {
        const { x, y, width, value } = props;
        return (
            <text
                x={x + width / 2}
                y={y}
                fill="#666"
                textAnchor="middle"
                dy={-6}
                fontSize={12}
                fontWeight="600"
            >
                {(value / 1_000_000).toFixed(1)}tr
            </text>
        );
    };

    return (
        <div className="space-y-4">
            <div className="flex items-center gap-2">
                <div className="w-1 h-6 bg-green-600 rounded-full" />
                <h2 className="text-xl font-bold">Trực quan hóa thay đổi</h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                {/* Chart */}
                <Card className="lg:col-span-2">
                    <CardHeader>
                        <CardTitle className="text-base">So sánh quy định cũ và mới</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ResponsiveContainer width="100%" height={300}>
                            <BarChart
                                data={chartData}
                                margin={{ top: 30, right: 30, left: 20, bottom: 5 }}
                            >
                                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                                <XAxis
                                    dataKey="name"
                                    tick={{ fill: '#6b7280', fontSize: 12 }}
                                    axisLine={{ stroke: '#d1d5db' }}
                                />
                                <YAxis
                                    tick={{ fill: '#6b7280', fontSize: 12 }}
                                    axisLine={{ stroke: '#d1d5db' }}
                                    tickFormatter={(value) => `${(value / 1_000_000).toFixed(0)}tr`}
                                />
                                <Tooltip
                                    formatter={(value: any) => formatVND(value)}
                                    contentStyle={{
                                        backgroundColor: 'white',
                                        border: '1px solid #e5e7eb',
                                        borderRadius: '8px',
                                    }}
                                />
                                <Legend
                                    wrapperStyle={{ paddingTop: '20px' }}
                                    formatter={(value) => (value === 'old' ? 'Quy định cũ' : 'Quy định mới')}
                                />
                                <Bar
                                    dataKey="old"
                                    fill="#6b7280"
                                    radius={[8, 8, 0, 0]}
                                    label={renderCustomBarLabel}
                                    name="old"
                                />
                                <Bar
                                    dataKey="new"
                                    fill="#22c55e"
                                    radius={[8, 8, 0, 0]}
                                    label={renderCustomBarLabel}
                                    name="new"
                                />
                            </BarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                {/* Summary Benefit Card */}
                <Card className="bg-gradient-to-br from-green-600 to-emerald-700 text-white">
                    <CardHeader>
                        <CardTitle className="text-base text-white/90">Tổng kết lợi ích</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div>
                            <p className="text-xs text-white/70 mb-2">BẠN TIẾT KIỆM ĐƯỢC</p>
                            <p className="text-3xl sm:text-2xl font-bold">
                                {formatVND(Math.abs(comparison.taxDifference))}
                            </p>
                            <p className="text-xs text-white/80 mt-1">tiền thuế/tháng</p>
                        </div>

                        <div className="pt-4 border-t border-white/20">
                            <p className="text-xs text-white/70 mb-2">THU NHẬP TĂNG THÊM</p>
                            <p className="text-3xl sm:text-2xl font-bold">
                                {formatVND(comparison.monthlySavings)}
                            </p>
                            <p className="text-xs text-white/80 mt-1">đồng/tháng</p>
                        </div>

                        {comparison.netPercentChange > 0 && (
                            <div className="pt-4 border-t border-white/20">
                                <p className="text-xs text-white/70 mb-1">TĂNG TRƯỞNG</p>
                                <p className="text-2xl font-bold">
                                    +{comparison.netPercentChange.toFixed(2)}%
                                </p>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
