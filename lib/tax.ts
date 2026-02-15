import type { TaxInput, TaxResult, TaxBracket, ComparisonResult, ChartData, RegionType } from '@/types';

// Tax brackets for old regulation (2020-2025) - 7 tiers
const OLD_TAX_BRACKETS: TaxBracket[] = [
    { level: 1, from: 0, to: 5_000_000, rate: 0.05 },
    { level: 2, from: 5_000_000, to: 10_000_000, rate: 0.10 },
    { level: 3, from: 10_000_000, to: 18_000_000, rate: 0.15 },
    { level: 4, from: 18_000_000, to: 32_000_000, rate: 0.20 },
    { level: 5, from: 32_000_000, to: 52_000_000, rate: 0.25 },
    { level: 6, from: 52_000_000, to: 80_000_000, rate: 0.30 },
    { level: 7, from: 80_000_000, to: null, rate: 0.35 },
];

// Tax brackets for new regulation (2026) - 5 tiers
const NEW_TAX_BRACKETS: TaxBracket[] = [
    { level: 1, from: 0, to: 10_000_000, rate: 0.05 },
    { level: 2, from: 10_000_000, to: 30_000_000, rate: 0.10 },
    { level: 3, from: 30_000_000, to: 60_000_000, rate: 0.20 },
    { level: 4, from: 60_000_000, to: 100_000_000, rate: 0.30 },
    { level: 5, from: 100_000_000, to: null, rate: 0.35 },
];

// Deduction amounts
const OLD_PERSONAL_DEDUCTION = 11_000_000;
const OLD_DEPENDENT_DEDUCTION = 4_400_000;
const NEW_PERSONAL_DEDUCTION = 15_500_000;
const NEW_DEPENDENT_DEDUCTION = 6_200_000;

// Insurance rates by region (BHXH + BHYT + BHTN = 10.5%)
const INSURANCE_RATE = 0.105;

// Regional minimum wages (for insurance calculation base)
const REGIONAL_MIN_WAGE: Record<RegionType, number> = {
    'I': 4_960_000,
    'II': 4_410_000,
    'III': 3_860_000,
    'IV': 3_450_000,
};

/**
 * Calculate progressive tax based on tax brackets
 */
function calculateProgressiveTax(taxableIncome: number, brackets: TaxBracket[]): number {
    if (taxableIncome <= 0) return 0;

    let tax = 0;
    let remainingIncome = taxableIncome;

    for (const bracket of brackets) {
        const bracketSize = bracket.to ? bracket.to - bracket.from : Infinity;
        const taxableInBracket = Math.min(remainingIncome, bracketSize);

        if (taxableInBracket <= 0) break;

        tax += taxableInBracket * bracket.rate;
        remainingIncome -= taxableInBracket;

        if (remainingIncome <= 0) break;
    }

    return Math.round(tax);
}

/**
 * Calculate insurance amount based on gross salary and region
 */
export function calculateInsurance(grossSalary: number, region: RegionType): number {
    // Insurance is calculated on gross salary, capped at 20x minimum wage
    const minWage = REGIONAL_MIN_WAGE[region];
    const insuranceBase = Math.min(grossSalary, minWage * 20);
    return Math.round(insuranceBase * INSURANCE_RATE);
}

/**
 * Calculate tax under old regulation (2020-2025)
 */
export function calculateOldRegulationTax(input: TaxInput): TaxResult {
    let grossSalary = input.monthlyIncome;
    let insurance = 0;

    // If input is net, we need to estimate gross
    if (input.salaryType === 'net') {
        grossSalary = estimateGrossFromNet(
            input.monthlyIncome,
            input.dependents,
            input.region,
            input.hasInsurance,
            'old'
        );
    }

    // Calculate insurance if applicable
    if (input.hasInsurance) {
        insurance = calculateInsurance(grossSalary, input.region);
    }

    // Calculate deductions
    const personalDeduction = OLD_PERSONAL_DEDUCTION;
    const dependentDeduction = input.dependents * OLD_DEPENDENT_DEDUCTION;
    const totalDeduction = personalDeduction + dependentDeduction + insurance;

    // Calculate taxable income
    const taxableIncome = Math.max(0, grossSalary - totalDeduction);

    // Calculate tax
    const taxAmount = calculateProgressiveTax(taxableIncome, OLD_TAX_BRACKETS);

    // Calculate net salary
    const netSalary = grossSalary - insurance - taxAmount;

    return {
        grossSalary,
        netSalary,
        insurance,
        personalDeduction,
        dependentDeduction,
        totalDeduction,
        taxableIncome,
        taxAmount,
    };
}

/**
 * Calculate tax under new regulation (2026)
 */
export function calculateNewRegulationTax(input: TaxInput): TaxResult {
    let grossSalary = input.monthlyIncome;
    let insurance = 0;

    // If input is net, we need to estimate gross
    if (input.salaryType === 'net') {
        grossSalary = estimateGrossFromNet(
            input.monthlyIncome,
            input.dependents,
            input.region,
            input.hasInsurance,
            'new'
        );
    }

    // Calculate insurance if applicable
    if (input.hasInsurance) {
        insurance = calculateInsurance(grossSalary, input.region);
    }

    // Calculate deductions
    const personalDeduction = NEW_PERSONAL_DEDUCTION;
    const dependentDeduction = input.dependents * NEW_DEPENDENT_DEDUCTION;
    const totalDeduction = personalDeduction + dependentDeduction + insurance;

    // Calculate taxable income
    const taxableIncome = Math.max(0, grossSalary - totalDeduction);

    // Calculate tax
    const taxAmount = calculateProgressiveTax(taxableIncome, NEW_TAX_BRACKETS);

    // Calculate net salary
    const netSalary = grossSalary - insurance - taxAmount;

    return {
        grossSalary,
        netSalary,
        insurance,
        personalDeduction,
        dependentDeduction,
        totalDeduction,
        taxableIncome,
        taxAmount,
    };
}

/**
 * Estimate gross salary from net using iterative approximation
 */
function estimateGrossFromNet(
    targetNet: number,
    dependents: number,
    region: RegionType,
    hasInsurance: boolean,
    regulation: 'old' | 'new'
): number {
    // Start with a rough estimate
    let estimatedGross = targetNet * 1.3;
    let iterations = 0;
    const maxIterations = 20;
    const tolerance = 1000; // 1000 VND tolerance

    while (iterations < maxIterations) {
        const input: TaxInput = {
            salaryType: 'gross',
            monthlyIncome: estimatedGross,
            dependents,
            region,
            hasInsurance,
        };

        const result = regulation === 'old'
            ? calculateOldRegulationTax(input)
            : calculateNewRegulationTax(input);

        const netDifference = result.netSalary - targetNet;

        if (Math.abs(netDifference) < tolerance) {
            break;
        }

        // Adjust estimate
        estimatedGross -= netDifference * 0.8;
        iterations++;
    }

    return Math.round(estimatedGross);
}

/**
 * Build comparison dataset for charts and display
 */
export function buildComparisonDataset(input: TaxInput): ComparisonResult {
    const oldResult = calculateOldRegulationTax(input);
    const newResult = calculateNewRegulationTax(input);

    const taxDifference = oldResult.taxAmount - newResult.taxAmount;
    const netDifference = newResult.netSalary - oldResult.netSalary;

    const taxPercentChange = oldResult.taxAmount > 0
        ? (taxDifference / oldResult.taxAmount) * 100
        : 0;

    const netPercentChange = oldResult.netSalary > 0
        ? (netDifference / oldResult.netSalary) * 100
        : 0;

    return {
        old: oldResult,
        new: newResult,
        taxDifference,
        netDifference,
        taxPercentChange,
        netPercentChange,
        monthlySavings: netDifference,
    };
}

/**
 * Build chart data for visualization
 */
export function buildChartData(comparison: ComparisonResult): ChartData[] {
    return [
        {
            name: 'Thuế phải đóng',
            old: comparison.old.taxAmount,
            new: comparison.new.taxAmount,
        },
        {
            name: 'Thực lĩnh (Net)',
            old: comparison.old.netSalary,
            new: comparison.new.netSalary,
        },
    ];
}

/**
 * Get tax bracket display data for 2026 regulation
 */
export function getNewTaxBrackets(): TaxBracket[] {
    return NEW_TAX_BRACKETS.map(bracket => ({
        ...bracket,
        quickFormula: calculateQuickFormula(bracket, NEW_TAX_BRACKETS),
    }));
}

/**
 * Calculate quick formula for tax bracket
 */
function calculateQuickFormula(bracket: TaxBracket, allBrackets: TaxBracket[]): string {
    let cumulativeTax = 0;

    for (let i = 0; i < bracket.level - 1; i++) {
        const b = allBrackets[i];
        const bracketSize = b.to ? b.to - b.from : 0;
        cumulativeTax += bracketSize * b.rate;
    }

    const deduction = cumulativeTax - (bracket.from * bracket.rate);

    if (deduction === 0) {
        return `${bracket.rate * 100}% TNTT`;
    }

    return `${bracket.rate * 100}% TNTT - ${Math.abs(Math.round(deduction / 1000))} tr`;
}
