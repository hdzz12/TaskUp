import { redirect } from 'next/navigation';
import Link from 'next/link';
import { isAdminAuthenticated } from '@/lib/auth';
import { ItemForm } from '@/components/ItemForm';
import { ArrowLeft, Sparkles } from 'lucide-react';

export default async function NewItemPage() {
  const isAuth = await isAdminAuthenticated();
  if (!isAuth) {
    redirect('/login');
  }

  return (
    <div className="min-h-screen bg-[var(--background)] text-[#d5ebe6] pb-20">
      <header className="border-b border-[#1f3f38] bg-[#091311]/90 backdrop-blur-md sticky top-0 z-30">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link
            href="/admin"
            className="flex items-center gap-2 text-xs font-medium text-[#8bb0a7] hover:text-[#dceee9] transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Dashboard</span>
          </Link>
          <div className="text-xs font-semibold text-[#84c2b5] flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#5ea898]" />
            <span>Tambah Tugas, Portofolio, atau Blog Jurnal</span>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 pt-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-[#dceee9]">
            Buat Tugas Kuliah, Proyek, atau Blog Baru
          </h1>
          <p className="text-xs text-[#7ea39a] mt-1">
            Data yang kamu simpan akan langsung tampil di halaman depan untuk diperiksa dosen atau dibaca publik.
          </p>
        </div>

        <ItemForm isEditing={false} />
      </main>
    </div>
  );
}
