import Link from 'next/link';
import { Shield, GraduationCap, FolderGit2, Sparkles, Layers, BookOpenText } from 'lucide-react';
import { isAdminAuthenticated } from '@/lib/auth';

export async function Navbar() {
  const isAuth = await isAdminAuthenticated();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#1f3f38] bg-[#091311]/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-16 flex items-center justify-between gap-2">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-3 group shrink-0">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#3e8e7e] to-[#3e8e7e] flex items-center justify-center font-bold text-[#edf7f5] text-xs shadow-md shadow-[#3e8e7e]/20">
              MH
            </div>
            <div className="hidden sm:block">
              <div className="font-semibold text-[#dceee9] group-hover:text-[#84c2b5] transition flex items-center gap-2 text-sm">
                Muhammad Hafidz
              </div>
            </div>
          </Link>

          {/* Desktop & Tablet Navigation */}
          <nav className="hidden sm:flex items-center gap-1 bg-[#0f1e1b] p-1 rounded-full border border-[#1f3f38]">
            <Link
              href="/#karya"
              className="px-3.5 py-1.5 rounded-full text-xs font-medium text-[#8bb0a7] hover:text-[#dceee9] hover:bg-[#162d28] transition cursor-pointer"
            >
              Semua
            </Link>
            <Link
              href="/?type=TUGAS#karya"
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium text-[#8bb0a7] hover:text-[#dceee9] hover:bg-[#162d28] transition cursor-pointer"
            >
              <GraduationCap className="w-3.5 h-3.5 text-[#5ea898]" />
              Tugas Kuliah
            </Link>
            <Link
              href="/?type=PORTO#karya"
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium text-[#8bb0a7] hover:text-[#dceee9] hover:bg-[#162d28] transition cursor-pointer"
            >
              <FolderGit2 className="w-3.5 h-3.5 text-[#5ea898]" />
              Portofolio
            </Link>
            <Link
              href="/?type=BLOG#karya"
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium text-[#8bb0a7] hover:text-[#dceee9] hover:bg-[#162d28] transition cursor-pointer"
            >
              <BookOpenText className="w-3.5 h-3.5 text-[#84c2b5]" />
              Blog & Jurnal
            </Link>
          </nav>

          {/* Admin Button */}
          <div className="flex items-center gap-2 shrink-0">
            {isAuth ? (
              <Link
                href="/admin"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#3e8e7e] hover:bg-[#4aa391] text-[#edf7f5] border border-[#3e8e7e]/30 shadow-md shadow-[#3e8e7e]/15 transition cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Admin</span>
              </Link>
            ) : (
              <Link
                href="/login"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-[#b5ddd4] hover:text-white bg-[#0f1e1b] hover:bg-[#17302a] border border-[#1f3f38] transition cursor-pointer"
                title="Akses Admin Hafidz (CRUD)"
              >
                <Shield className="w-3.5 h-3.5 text-[#5ea898]" />
                <span>Login</span>
              </Link>
            )}
          </div>
        </div>

        {/* Mobile Navigation bar */}
        <div className="sm:hidden flex items-center justify-around py-2 border-t border-[#19322c] gap-1 text-[11px] overflow-x-auto no-scrollbar">
          <Link
            href="/#karya"
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg font-medium text-[#8bb0a7] hover:text-[#dceee9] whitespace-nowrap"
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Semua</span>
          </Link>
          <Link
            href="/?type=TUGAS#karya"
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg font-medium text-[#84c2b5] hover:text-[#b5ddd4] whitespace-nowrap"
          >
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Tugas</span>
          </Link>
          <Link
            href="/?type=PORTO#karya"
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg font-medium text-[#84c2b5] hover:text-[#b5ddd4] whitespace-nowrap"
          >
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>Porto</span>
          </Link>
          <Link
            href="/?type=BLOG#karya"
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg font-medium text-[#b5ddd4] hover:text-[#dceee9] whitespace-nowrap"
          >
            <BookOpenText className="w-3.5 h-3.5" />
            <span>Jurnal</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
