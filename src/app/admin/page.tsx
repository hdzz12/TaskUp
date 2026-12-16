import { redirect } from 'next/navigation';
import Link from 'next/link';
import { isAdminAuthenticated } from '@/lib/auth';
import { getAllItems, getDbStatus } from '@/lib/data';
import { AdminItemList } from '@/components/AdminItemList';
import { LogoutButton } from '@/components/LogoutButton';
import {
  Plus,
  Shield,
  Database,
  GraduationCap,
  FolderGit2,
  BookOpenText,
  Clock,
  ArrowLeft,
} from 'lucide-react';

export default async function AdminDashboardPage() {
  const isAuth = await isAdminAuthenticated();
  if (!isAuth) {
    redirect('/login');
  }

  const items = await getAllItems();
  const dbStatus = await getDbStatus();

  const totalTugas = items.filter((i) => i.type === 'TUGAS').length;
  const totalPorto = items.filter((i) => i.type === 'PORTO').length;
  const totalBlog = items.filter((i) => i.type === 'BLOG').length;
  const siapDicek = items.filter((i) => i.type === 'TUGAS' && i.status === 'SIAP_DICEK').length;

  return (
    <div className="min-h-screen bg-[var(--background)] text-[#d5ebe6] pb-20">
      {/* Top Header */}
      <header className="border-b border-[#1f3f38] bg-[#091311]/90 backdrop-blur-md sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="p-2 rounded-lg bg-[#0f1e1b] hover:bg-[#17302a] text-[#8bb0a7] hover:text-[#dceee9] border border-[#1f3f38] transition"
              title="Lihat Website Publik"
            >
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <div>
              <div className="flex items-center gap-2 font-bold text-[#dceee9] text-sm sm:text-base">
                <Shield className="w-4 h-4 text-[#5ea898]" />
                <span>Admin Dashboard Hafidz</span>
              </div>
              <p className="text-[11px] text-[#7ea39a]">
                Pusat Kelola Tugas, Portofolio & Blog Jurnal (CRUD)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/admin/new"
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-[#3e8e7e] hover:bg-[#4aa391] text-[#edf7f5] border border-[#3e8e7e]/30 shadow-md shadow-[#3e8e7e]/20 transition"
            >
              <Plus className="w-4 h-4" />
              <span>Tambah Baru</span>
            </Link>

            <LogoutButton />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-6">
        {/* Database Status Alert Banner */}
        <div
          className={`p-4 sm:p-5 rounded-2xl border flex flex-col md:flex-row items-start md:items-center justify-between gap-4 ${
            dbStatus.isDatabaseConnected
              ? 'bg-[#10221e] border-[#3e8e7e]/35 text-[#b5ddd4]'
              : 'bg-amber-950/20 border-amber-500/30 text-amber-200'
          }`}
        >
          <div className="flex items-start gap-3">
            <div
              className={`p-2 rounded-xl mt-0.5 ${
                dbStatus.isDatabaseConnected
                  ? 'bg-[#3e8e7e]/20 text-[#5ea898]'
                  : 'bg-amber-500/20 text-amber-400'
              }`}
            >
              <Database className="w-5 h-5" />
            </div>
            <div>
              <div className="font-semibold text-sm flex items-center gap-2">
                <span>
                  {dbStatus.isDatabaseConnected
                    ? 'Database Neon PostgreSQL Terhubung!'
                    : 'Penyimpanan Lokal Aktif (Fallback Mode)'}
                </span>
                <span
                  className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${
                    dbStatus.isDatabaseConnected
                      ? 'bg-[#3e8e7e]/20 text-[#84c2b5]'
                      : 'bg-amber-500/20 text-amber-400'
                  }`}
                >
                  {dbStatus.isDatabaseConnected ? 'Neon Cloud' : 'Local JSON'}
                </span>
              </div>
              <p className="text-xs text-[#7ea39a] mt-1">
                {dbStatus.isDatabaseConnected
                  ? 'Data tugas, portofolio, dan blog jurnal Anda tersimpan aman di Neon Serverless PostgreSQL.'
                  : 'Operasi CRUD berjalan menggunakan penyimpanan lokal. Hubungkan Neon Postgres di Vercel untuk mode cloud.'}
              </p>
            </div>
          </div>

          {!dbStatus.isDatabaseConnected && (
            <div className="text-xs bg-[#0b1714] px-3.5 py-2 rounded-xl border border-[#1f3f38] text-[#b5ddd4] shrink-0">
              <span className="font-semibold text-amber-400">Cara Hubungkan Neon di Vercel:</span>
              <div className="text-[11px] text-[#7ea39a] mt-0.5">
                Vercel Dashboard â†’ Tab <strong>Storage</strong> â†’ Pilih <strong>Neon Postgres</strong> â†’ Klik <strong>Connect</strong>.
              </div>
            </div>
          )}
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 rounded-2xl bg-[#0f1e1b]/80 border border-[#1f3f38]">
            <div className="flex items-center justify-between text-[#8bb0a7] text-xs mb-1">
              <span>Tugas Kuliah</span>
              <GraduationCap className="w-4 h-4 text-[#5ea898]" />
            </div>
            <div className="text-2xl font-bold text-[#dceee9]">{totalTugas}</div>
            <div className="text-[11px] text-[#64887f] mt-0.5">Mata Kuliah Dosen</div>
          </div>

          <div className="p-4 rounded-2xl bg-[#0f1e1b]/80 border border-[#1f3f38]">
            <div className="flex items-center justify-between text-[#8bb0a7] text-xs mb-1">
              <span>Portofolio</span>
              <FolderGit2 className="w-4 h-4 text-[#5ea898]" />
            </div>
            <div className="text-2xl font-bold text-[#dceee9]">{totalPorto}</div>
            <div className="text-[11px] text-[#64887f] mt-0.5">Proyek Showcase</div>
          </div>

          <div className="p-4 rounded-2xl bg-[#0f1e1b]/80 border border-[#1f3f38]">
            <div className="flex items-center justify-between text-[#8bb0a7] text-xs mb-1">
              <span>Blog & Jurnal</span>
              <BookOpenText className="w-4 h-4 text-[#84c2b5]" />
            </div>
            <div className="text-2xl font-bold text-[#b5ddd4]">{totalBlog}</div>
            <div className="text-[11px] text-[#64887f] mt-0.5">Resume & Artikel</div>
          </div>

          <div className="p-4 rounded-2xl bg-[#3e8e7e]/15 border border-[#3e8e7e]/30">
            <div className="flex items-center justify-between text-[#84c2b5] text-xs mb-1">
              <span>Siap Dicek Dosen</span>
              <Clock className="w-4 h-4 text-[#5ea898]" />
            </div>
            <div className="text-2xl font-bold text-[#5ea898]">{siapDicek}</div>
            <div className="text-[11px] text-[#84c2b5]/70 mt-0.5">Perlu Pemeriksaan</div>
          </div>
        </div>

        {/* CRUD Table / Manager */}
        <div className="pt-2">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-bold text-[#dceee9]">
                Daftar Semua Konten ({items.length})
              </h2>
              <p className="text-xs text-[#7ea39a]">
                Klik judul untuk melihat halaman publik, gunakan tombol aksi untuk edit status atau hapus data.
              </p>
            </div>
          </div>

          <AdminItemList initialItems={items} />
        </div>
      </main>
    </div>
  );
}
