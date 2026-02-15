// Type definitions for tax calculator

export type SalaryType = 'gross' | 'net';
export type RegionType = 'I' | 'II' | 'III' | 'IV';

export interface TaxInput {
    salaryType: SalaryType;
    monthlyIncome: number;
    dependents: number;
    region: RegionType;
    hasInsurance: boolean;
}

export interface TaxBracket {
    level: number;
    from: number;
    to: number | null;
    rate: number;
    quickFormula?: string;
}

export interface TaxResult {
    grossSalary: number;
    netSalary: number;
    insurance: number;
    personalDeduction: number;
    dependentDeduction: number;
    totalDeduction: number;
    taxableIncome: number;
    taxAmount: number;
}

export interface ComparisonResult {
    old: TaxResult;
    new: TaxResult;
    taxDifference: number;
    netDifference: number;
    taxPercentChange: number;
    netPercentChange: number;
    monthlySavings: number;
}

export interface ChartData {
    name: string;
    old: number;
    new: number;
}
