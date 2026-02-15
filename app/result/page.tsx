'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import type { TaxInput, ComparisonResult } from '@/types';
import { buildComparisonDataset } from '@/lib/tax';
import { TaxInputForm } from '@/components/tax/TaxInputForm';
import { ComparisonCards } from '@/components/tax/ComparisonCards';
import { VisualizationSection } from '@/components/tax/VisualizationSection';
import { DetailedCalculationTable } from '@/components/tax/DetailedCalculationTable';
import { TaxBracketTable } from '@/components/tax/TaxBracketTable';
import { FAQSection } from '@/components/tax/FAQSection';
import { CircleDollarSign } from 'lucide-react';

// Main Content Component
function TaxCalculatorContent() {
    const searchParams = useSearchParams();

    // Read and parse query parameters - NO HARDCODED DEFAULTS if params exist
    const getDefaultInput = (): TaxInput => {
        const income = searchParams.get('income');
        const type = searchParams.get('type');
        const dependents = searchParams.get('dependents');
        const region = searchParams.get('region');
        const insurance = searchParams.get('insurance');

        // Only use defaults if NO params exist at all
        const hasParams = income || type || dependents || region || insurance;

        if (!hasParams) {
            // Fallback defaults only when no params provided
            return {
                salaryType: 'gross',
                monthlyIncome: 35_000_000,
                dependents: 2,
                region: 'I',
                hasInsurance: true,
            };
        }

        // Parse params with individual fallbacks
        return {
            salaryType: type === 'net' ? 'net' : type === 'gross' ? 'gross' : 'gross',
            monthlyIncome: income ? parseInt(income, 10) : 35_000_000,
            dependents: dependents ? parseInt(dependents, 10) : 0,
            region: (region && ['I', 'II', 'III', 'IV'].includes(region) ? region : 'I') as any,
            hasInsurance: insurance === 'true',
        };
    };

    const defaultInput = getDefaultInput();

    const [comparison, setComparison] = useState<ComparisonResult>(
        buildComparisonDataset(defaultInput)
    );

    const handleCalculate = (input: TaxInput) => {
        const result = buildComparisonDataset(input);
        setComparison(result);
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <header className="bg-white border-b sticky top-0 z-50 shadow-sm">
                <div className="container mx-auto px-4 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <button
                                onClick={() => window.location.href = '/'}
                                className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-600 to-emerald-700 flex items-center justify-center text-white text-xl font-bold hover:scale-105 transition-transform cursor-pointer"
                                title="Quay lại trang chủ"
                            >
                                <CircleDollarSign />
                            </button>
                            <div>
                                <h1 className="text-2xl font-bold text-gray-900">
                                    Công cụ tính Thuế TNCN 2026
                                </h1>
                                <p className="text-sm text-muted-foreground">
                                    Hệ thống so sánh thông minh
                                </p>
                            </div>
                        </div>
                        <div className="hidden md:block">
                            <span className="inline-flex items-center gap-2 bg-green-100 text-green-800 text-xs font-semibold px-3 py-1.5 rounded-full">
                                <span className="w-2 h-2 bg-green-600 rounded-full animate-pulse" />
                                Hiệu lực từ 1/7/2026
                            </span>
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="container mx-auto px-4 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Left Column - Input Form */}
                    <div className="lg:col-span-1">
                        <div className="sticky top-24">
                            <TaxInputForm onCalculate={handleCalculate} defaultValues={defaultInput} />
                        </div>
                    </div>

                    {/* Right Column - Results */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Comparison Cards */}
                        <ComparisonCards comparison={comparison} />

                        {/* Visualization Section */}
                        <VisualizationSection comparison={comparison} />

                        {/* Detailed Calculation Table */}
                        <DetailedCalculationTable comparison={comparison} />

                        {/* Tax Bracket Table */}
                        <TaxBracketTable />

                        {/* FAQ Section */}
                        <FAQSection />
                    </div>
                </div>
            </main>

            {/* Footer */}
            <footer className="bg-white border-t mt-16">
                <div className="container mx-auto px-4 py-8">
                    <div className="text-center space-y-2">
                        <p className="text-sm font-semibold text-gray-900">
                            Tính Thuế TNCN 2026
                        </p>
                        <p className="text-xs text-muted-foreground">
                            Công cụ được phát triển nhằm mục đích tư vấn tham khảo. Mọi thông tin chỉ mang tính chất dự kiến.
                        </p>
                        <p className="text-xs text-muted-foreground">
                            Để có kết quả chính xác nhất, vui lòng tham khảo ý kiến của cơ quan thuế hoặc chuyên gia tư vấn thuế.
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}

export default function TaxCalculatorPage() {
    return (
        <Suspense fallback={
            <div className="flex items-center justify-center min-h-screen">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-700"></div>
            </div>
        }>
            <TaxCalculatorContent />
        </Suspense>
    );
}
