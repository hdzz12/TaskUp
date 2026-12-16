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
      <body className="min-h-full flex flex-col bg-[var(--background)] text-[#d8efe4] selection:bg-[#10b981] selection:text-[#03120c]">
        {children}
      </body>
    </html>
  );
}
