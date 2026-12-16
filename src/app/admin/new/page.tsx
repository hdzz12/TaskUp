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
    <div className="min-h-screen bg-[var(--background)] text-[#d8efe4] pb-20">
      <header className="border-b border-[#163a2c] bg-[#040d0a]/90 backdrop-blur-md sticky top-0 z-30">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link
            href="/admin"
            className="flex items-center gap-2 text-xs font-medium text-[#86b5a0] hover:text-[#d1fae5] transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Dashboard</span>
          </Link>
          <div className="text-xs font-semibold text-[#6ee7b7] flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#34d399]" />
            <span>Tambah Tugas, Portofolio, atau Blog Jurnal</span>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 pt-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-[#d1fae5]">
            Buat Tugas Kuliah, Proyek, atau Blog Baru
          </h1>
          <p className="text-xs text-[#7ea896] mt-1">
            Data yang kamu simpan akan langsung tampil di halaman depan untuk diperiksa dosen atau dibaca publik.
          </p>
        </div>

        <ItemForm isEditing={false} />
      </main>
    </div>
  );
}
