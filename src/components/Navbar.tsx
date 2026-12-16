import Link from 'next/link';
import { Shield, GraduationCap, FolderGit2, Sparkles, Layers, BookOpenText } from 'lucide-react';
import { isAdminAuthenticated } from '@/lib/auth';

export async function Navbar() {
  const isAuth = await isAdminAuthenticated();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#163a2c] bg-[#040d0a]/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-16 flex items-center justify-between gap-2">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-3 group shrink-0">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#0d7a55] to-[#10b981] flex items-center justify-center font-bold text-[#ecfdf5] text-xs shadow-md shadow-[#10b981]/20">
              MH
            </div>
            <div className="hidden sm:block">
              <div className="font-semibold text-[#d1fae5] group-hover:text-[#6ee7b7] transition flex items-center gap-2 text-sm">
                Muhammad Hafidz
              </div>
            </div>
          </Link>

          {/* Desktop & Tablet Navigation */}
          <nav className="hidden sm:flex items-center gap-1 bg-[#081712] p-1 rounded-full border border-[#163a2c]">
            <Link
              href="/#karya"
              className="px-3.5 py-1.5 rounded-full text-xs font-medium text-[#86b5a0] hover:text-[#d1fae5] hover:bg-[#0d261d] transition cursor-pointer"
            >
              Semua
            </Link>
            <Link
              href="/?type=TUGAS#karya"
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium text-[#86b5a0] hover:text-[#d1fae5] hover:bg-[#0d261d] transition cursor-pointer"
            >
              <GraduationCap className="w-3.5 h-3.5 text-[#34d399]" />
              Tugas Kuliah
            </Link>
            <Link
              href="/?type=PORTO#karya"
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium text-[#86b5a0] hover:text-[#d1fae5] hover:bg-[#0d261d] transition cursor-pointer"
            >
              <FolderGit2 className="w-3.5 h-3.5 text-[#34d399]" />
              Portofolio
            </Link>
            <Link
              href="/?type=BLOG#karya"
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium text-[#86b5a0] hover:text-[#d1fae5] hover:bg-[#0d261d] transition cursor-pointer"
            >
              <BookOpenText className="w-3.5 h-3.5 text-[#6ee7b7]" />
              Blog & Jurnal
            </Link>
          </nav>

          {/* Admin Button */}
          <div className="flex items-center gap-2 shrink-0">
            {isAuth ? (
              <Link
                href="/admin"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#0d7a55] hover:bg-[#109467] text-[#ecfdf5] border border-[#10b981]/30 shadow-md shadow-[#10b981]/15 transition cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Admin</span>
              </Link>
            ) : (
              <Link
                href="/login"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-[#a7f3d0] hover:text-white bg-[#081712] hover:bg-[#0e2a1f] border border-[#163a2c] transition cursor-pointer"
                title="Akses Admin Hafidz (CRUD)"
              >
                <Shield className="w-3.5 h-3.5 text-[#34d399]" />
                <span>Login</span>
              </Link>
            )}
          </div>
        </div>

        {/* Mobile Navigation bar */}
        <div className="sm:hidden flex items-center justify-around py-2 border-t border-[#122e22] gap-1 text-[11px] overflow-x-auto no-scrollbar">
          <Link
            href="/#karya"
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg font-medium text-[#86b5a0] hover:text-[#d1fae5] whitespace-nowrap"
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Semua</span>
          </Link>
          <Link
            href="/?type=TUGAS#karya"
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg font-medium text-[#6ee7b7] hover:text-[#a7f3d0] whitespace-nowrap"
          >
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Tugas</span>
          </Link>
          <Link
            href="/?type=PORTO#karya"
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg font-medium text-[#6ee7b7] hover:text-[#a7f3d0] whitespace-nowrap"
          >
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>Porto</span>
          </Link>
          <Link
            href="/?type=BLOG#karya"
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg font-medium text-[#a7f3d0] hover:text-[#d1fae5] whitespace-nowrap"
          >
            <BookOpenText className="w-3.5 h-3.5" />
            <span>Jurnal</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
