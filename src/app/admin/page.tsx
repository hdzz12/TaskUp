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
    <div className="min-h-screen bg-[var(--background)] text-[#d8efe4] pb-20">
      {/* Top Header */}
      <header className="border-b border-[#163a2c] bg-[#040d0a]/90 backdrop-blur-md sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="p-2 rounded-lg bg-[#081712] hover:bg-[#0e2a1f] text-[#86b5a0] hover:text-[#d1fae5] border border-[#163a2c] transition"
              title="Lihat Website Publik"
            >
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <div>
              <div className="flex items-center gap-2 font-bold text-[#d1fae5] text-sm sm:text-base">
                <Shield className="w-4 h-4 text-[#34d399]" />
                <span>Admin Dashboard Hafidz</span>
              </div>
              <p className="text-[11px] text-[#7ea896]">
                Pusat Kelola Tugas, Portofolio & Blog Jurnal (CRUD)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/admin/new"
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-[#0d7a55] hover:bg-[#109467] text-[#ecfdf5] border border-[#10b981]/30 shadow-md shadow-[#10b981]/20 transition"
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
              ? 'bg-[#081c14] border-[#10b981]/35 text-[#a7f3d0]'
              : 'bg-amber-950/20 border-amber-500/30 text-amber-200'
          }`}
        >
          <div className="flex items-start gap-3">
            <div
              className={`p-2 rounded-xl mt-0.5 ${
                dbStatus.isDatabaseConnected
                  ? 'bg-[#10b981]/20 text-[#34d399]'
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
                      ? 'bg-[#10b981]/20 text-[#6ee7b7]'
                      : 'bg-amber-500/20 text-amber-400'
                  }`}
                >
                  {dbStatus.isDatabaseConnected ? 'Neon Cloud' : 'Local JSON'}
                </span>
              </div>
              <p className="text-xs text-[#7ea896] mt-1">
                {dbStatus.isDatabaseConnected
                  ? 'Data tugas, portofolio, dan blog jurnal Anda tersimpan aman di Neon Serverless PostgreSQL.'
                  : 'Operasi CRUD berjalan menggunakan penyimpanan lokal. Hubungkan Neon Postgres di Vercel untuk mode cloud.'}
              </p>
            </div>
          </div>

          {!dbStatus.isDatabaseConnected && (
            <div className="text-xs bg-[#05100c] px-3.5 py-2 rounded-xl border border-[#163a2c] text-[#a7f3d0] shrink-0">
              <span className="font-semibold text-amber-400">Cara Hubungkan Neon di Vercel:</span>
              <div className="text-[11px] text-[#7ea896] mt-0.5">
                Vercel Dashboard → Tab <strong>Storage</strong> → Pilih <strong>Neon Postgres</strong> → Klik <strong>Connect</strong>.
              </div>
            </div>
          )}
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 rounded-2xl bg-[#081712]/80 border border-[#163a2c]">
            <div className="flex items-center justify-between text-[#86b5a0] text-xs mb-1">
              <span>Tugas Kuliah</span>
              <GraduationCap className="w-4 h-4 text-[#34d399]" />
            </div>
            <div className="text-2xl font-bold text-[#d1fae5]">{totalTugas}</div>
            <div className="text-[11px] text-[#648d7c] mt-0.5">Mata Kuliah Dosen</div>
          </div>

          <div className="p-4 rounded-2xl bg-[#081712]/80 border border-[#163a2c]">
            <div className="flex items-center justify-between text-[#86b5a0] text-xs mb-1">
              <span>Portofolio</span>
              <FolderGit2 className="w-4 h-4 text-[#34d399]" />
            </div>
            <div className="text-2xl font-bold text-[#d1fae5]">{totalPorto}</div>
            <div className="text-[11px] text-[#648d7c] mt-0.5">Proyek Showcase</div>
          </div>

          <div className="p-4 rounded-2xl bg-[#081712]/80 border border-[#163a2c]">
            <div className="flex items-center justify-between text-[#86b5a0] text-xs mb-1">
              <span>Blog & Jurnal</span>
              <BookOpenText className="w-4 h-4 text-[#6ee7b7]" />
            </div>
            <div className="text-2xl font-bold text-[#a7f3d0]">{totalBlog}</div>
            <div className="text-[11px] text-[#648d7c] mt-0.5">Resume & Artikel</div>
          </div>

          <div className="p-4 rounded-2xl bg-[#0d7a55]/15 border border-[#10b981]/30">
            <div className="flex items-center justify-between text-[#6ee7b7] text-xs mb-1">
              <span>Siap Dicek Dosen</span>
              <Clock className="w-4 h-4 text-[#34d399]" />
            </div>
            <div className="text-2xl font-bold text-[#34d399]">{siapDicek}</div>
            <div className="text-[11px] text-[#6ee7b7]/70 mt-0.5">Perlu Pemeriksaan</div>
          </div>
        </div>

        {/* CRUD Table / Manager */}
        <div className="pt-2">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-bold text-[#d1fae5]">
                Daftar Semua Konten ({items.length})
              </h2>
              <p className="text-xs text-[#7ea896]">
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
