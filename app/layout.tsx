import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin", "vietnamese"] });

export const metadata: Metadata = {
    title: "Công cụ tính Thuế TNCN 2026 - Hệ thống so sánh thông minh",
    description: "Công cụ tính toán và so sánh thuế thu nhập cá nhân theo quy định cũ và quy định mới 2026. Giúp bạn dễ dàng tính toán thuế TNCN chính xác.",
    keywords: "thuế TNCN, thuế thu nhập cá nhân, thuế 2026, tính thuế, giảm trừ gia cảnh",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="vi">
            <body className={inter.className}>{children}</body>
        </html>
    );
}
