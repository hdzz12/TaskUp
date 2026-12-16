import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Muhammad Hafidz | Academic & Project Portfolio",
  description: "Platform showcase proyek, resume jurnal, dan arsip pengumpulan tugas kuliah Muhammad Hafidz.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className="h-full dark">
      <body className="min-h-full flex flex-col bg-[var(--background)] text-[#d5ebe6] selection:bg-[#3e8e7e] selection:text-[#f0faf7]">
        {children}
      </body>
    </html>
  );
}
