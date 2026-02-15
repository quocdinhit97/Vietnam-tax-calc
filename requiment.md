🚀 Build Instruction – Next.js (Single Page Only)

You are a senior frontend engineer.

Build a production-ready single page web application using Next.js (App Router) based exactly on the provided design image.

⚠️ Important:

Only build this page: “Công cụ tính Thuế TNCN 2026”

Do NOT build loan calculator page

All UI text must be written in Vietnamese

Follow the layout and visual hierarchy from the design

🧱 Tech Stack

Next.js (latest stable, App Router)

TypeScript

Tailwind CSS

Shadcn/UI

Recharts (for charts)

React Hook Form

Zod validation

clsx / cn utility

Optional but recommended:

Framer Motion (subtle animation)

next-themes (light/dark mode support)

📂 Project Structure
/app
  /thue-tncn-2026
    page.tsx
/components
  /layout
  /tax
  /charts
/lib
  tax.ts
  utils.ts
/types


All tax calculation logic must be in /lib/tax.ts.

🎯 Page Overview

Page Title:
Công cụ tính Thuế TNCN 2026
Subtitle:
Hệ thống so sánh thông minh

Badge:
Hiệu lực từ 1/7/2026

🧮 FUNCTIONAL REQUIREMENTS
1️⃣ Input Panel (Left Card)

Fields:

Loại lương (Toggle)

Lương Gross

Lương Net

Thu nhập tháng (VND) – formatted input

Số người phụ thuộc – plus/minus control

Vùng tối thiểu – dropdown:

Vùng I (Thành phố trực thuộc TW)

Vùng II

Vùng III

Vùng IV

Toggle:

Đóng bảo hiểm trên lương

Button:

“Tính toán lại”

Use React Hook Form + Zod.

2️⃣ Result Cards (Top Right)

Two comparison cards:

Card 1 – Quy định cũ

Lương thực lĩnh (Net)

Thuế TNCN phải nộp

Card 2 – Quy định 2026 (highlighted)

Lương thực lĩnh (Net)

Monthly increase badge (e.g. +3,070,000 đ/tháng)

Thuế TNCN phải nộp

The 2026 card must:

Have green border

Be visually dominant

Show benefit clearly

📊 3️⃣ Visualization Section

Section title:
Trực quan hóa thay đổi

Must show clearly:

Thuế phải đóng (Cũ vs 2026)

Thực lĩnh (Net) (Cũ vs 2026)

Use:

Grouped Bar Chart (Recharts)

Green for 2026

Neutral gray for Cũ

Display:

Value labels above bars

Percentage or absolute delta indicator

Clean legend:

Quy định cũ

Quy định mới

On the right:
A summary card:
Tổng kết lợi ích

Bạn tiết kiệm được

Thu nhập tăng thêm

This must be visually emphasized.

📋 4️⃣ Chi tiết tính toán (Table)

Table columns:

Khoản mục

Quy định cũ

Quy định mới

Chênh lệch

Include:

Lương Gross

Bảo hiểm

Giảm trừ bản thân

Giảm trừ NPT

Thuế TNCN tạm tính

Requirements:

Right-aligned numbers

Highlight positive difference in green

Negative difference in red

Sticky header on scroll

📑 5️⃣ Biểu thuế lũy tiến 7 bậc (2026)

Dark styled card.

Columns:

Bậc

Thu nhập tính thuế/tháng

Thuế suất

Công thức nhanh

Use:

Clean table layout

Hover effect

Subtle row highlight

❓ 6️⃣ FAQ Section

Accordion style:

Title:
Giải đáp thắc mắc về Luật Thuế 2026

Use collapsible accordion components.

Smooth animation required.

🧮 TAX LOGIC REQUIREMENTS

Create /lib/tax.ts:

Must support:

Progressive tax calculation (7 brackets)

Old regulation logic

New 2026 regulation logic

Deduction:

Bản thân

Người phụ thuộc

Optional insurance deduction

All calculation logic must be separated from UI.

No business logic inside components.

🎨 DESIGN SYSTEM

Fintech SaaS aesthetic

Soft gray background

16px rounded cards

Clean spacing (8px scale)

Strong typography hierarchy

Clear visual grouping

Accessible color contrast

Primary accent: modern green

📱 RESPONSIVE REQUIREMENTS

Desktop:

2-column layout (inputs left, results right)

Mobile:

Stacked layout

Charts responsive

Table scroll horizontally if needed

⚡ PERFORMANCE

Use Server Components where possible

Chart must be client component

Memoize heavy calculations

Avoid unnecessary re-renders

📦 OUTPUT

Deliver:

Complete working Next.js page

Clean TypeScript types

Reusable components

Production-ready structure

No placeholder calculations

The result must feel like a premium fintech SaaS product ready for deployment.

All UI content must be in Vietnamese.

📌 I. CURRENT REGULATION (2020–2025)
Step 1 – Calculate Taxable Income

Thu nhập tính thuế = Thu nhập chịu thuế − Các khoản giảm trừ

Các khoản giảm trừ:

Giảm trừ bản thân: 11,000,000 đ/tháng

Giảm trừ người phụ thuộc: 4,400,000 đ/người/tháng

Bảo hiểm bắt buộc (BHXH, BHYT, BHTN)

Đóng góp từ thiện (nếu có)

Step 2 – Apply Progressive Tax (7 brackets)
Bậc	Thu nhập tính thuế/tháng	Thuế suất
1	Đến 5 triệu	5%
2	Trên 5–10 triệu	10%
3	Trên 10–18 triệu	15%
4	Trên 18–32 triệu	20%
5	Trên 32–52 triệu	25%
6	Trên 52–80 triệu	30%
7	Trên 80 triệu	35%

Progressive calculation required (not flat).

📌 II. NEW REGULATION 2026
Step 1 – Calculate Taxable Income

Thu nhập tính thuế = Thu nhập chịu thuế − Các khoản giảm trừ

Các khoản giảm trừ:

Giảm trừ bản thân: 15,500,000 đ/tháng

Giảm trừ người phụ thuộc: 6,200,000 đ/người/tháng

Bảo hiểm bắt buộc

Đóng góp từ thiện (nếu có)

Step 2 – Apply Progressive Tax (5 brackets)
Bậc	Thu nhập tính thuế/tháng	Thuế suất
1	Đến 10 triệu	5%
2	Trên 10–30 triệu	10%
3	Trên 30–60 triệu	20%
4	Trên 60–100 triệu	30%
5	Trên 100 triệu	35%

Must calculate progressively.

⚠️ CRITICAL REQUIREMENT – DATA STRUCTURING FOR CHART

The AI must:

Separate calculation layer from visualization layer.

Create a dedicated function:

buildComparisonDataset(input): ChartData


This function must:

Take user input (gross, dependents, insurance, etc.)

Return structured dataset for chart rendering

Include:

{
  taxOld: number,
  taxNew: number,
  netOld: number,
  netNew: number,
  taxDifference: number,
  netDifference: number,
  taxPercentChange: number,
  netPercentChange: number
}


Do NOT calculate directly inside chart component.

Charts must use structured, transformed data only.

📊 Chart Requirements (Must Reflect Real Data)

Chart must dynamically reflect user input.

Use:

Grouped Bar Chart

Data structure example:

[
  {
    name: "Thuế phải đóng",
    cu: taxOld,
    moi: taxNew
  },
  {
    name: "Thực lĩnh (Net)",
    cu: netOld,
    moi: netNew
  }
]


Requirements:

Accurate values based on input

Delta labels displayed above bars

Green highlight when user benefits

Responsive behavior

Memoize heavy calculations

📂 Code Architecture Rules

/lib/tax.ts → pure calculation functions

/lib/chart.ts (optional) → dataset transformation

UI components must NOT contain tax logic

Use TypeScript types for:

TaxInput

TaxResult

ChartData

📐 Formula Summary (Must Be Implemented)
General Formula

Thuế TNCN = Tổng thuế lũy tiến từng phần

Thu nhập tính thuế = Thu nhập chịu thuế − Các khoản giảm trừ

Net income = Gross − Thuế − Bảo hiểm

🧠 Additional Engineering Requirements

Edge case handling:

Taxable income < 0

No dependents

Very high income (> 200 triệu)

Use number formatting (VND)

Avoid floating-point rounding errors

Round tax to nearest đồng

Memoize calculations

📦 Final Deliverable Must Include

Accurate progressive tax calculation

Accurate comparison old vs new

Chart fully data-driven

Clean separation of concerns

Production-ready structure

No placeholder logic

The final result must be:

Technically correct

Financially accurate

Architecturally clean

Fully reactive to user input

Ready for deployment