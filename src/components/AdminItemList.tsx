'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Item, AssignmentStatus } from '@/lib/types';
import {
  Edit3,
  Trash2,
  ExternalLink,
  Search,
  GraduationCap,
  FolderGit2,
  BookOpenText,
  Award,
} from 'lucide-react';

interface Props {
  initialItems: Item[];
}

export function AdminItemList({ initialItems }: Props) {
  const router = useRouter();
  const [items, setItems] = useState<Item[]>(initialItems);
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<'ALL' | 'TUGAS' | 'PORTO' | 'BLOG'>('ALL');
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const filtered = items.filter((item) => {
    if (typeFilter !== 'ALL' && item.type !== typeFilter) return false;
    if (search.trim() !== '') {
      const q = search.toLowerCase();
      const inTitle = item.title.toLowerCase().includes(q);
      const inSubject = item.subject?.toLowerCase().includes(q) ?? false;
      const inLecturer = item.lecturer?.toLowerCase().includes(q) ?? false;
      return inTitle || inSubject || inLecturer;
    }
    return true;
  });

  const handleDelete = async (id: string, title: string) => {
    if (!confirm(`Yakin ingin menghapus "${title}"?`)) return;

    setDeletingId(id);
    try {
      const res = await fetch(`/api/items/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setItems((prev) => prev.filter((i) => i.id !== id));
        router.refresh();
      } else {
        alert('Gagal menghapus item.');
      }
    } catch {
      alert('Terjadi kesalahan koneksi.');
    } finally {
      setDeletingId(null);
    }
  };

  const handleStatusChange = async (id: string, newStatus: AssignmentStatus) => {
    setUpdatingId(id);
    try {
      const res = await fetch(`/api/items/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) {
        setItems((prev) => prev.map((i) => (i.id === id ? { ...i, status: newStatus } : i)));
        router.refresh();
      }
    } catch {
      alert('Gagal memperbarui status.');
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className="space-y-4">
      {/* Search & Tabs */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 p-1 bg-[#081712] rounded-xl border border-[#163a2c] overflow-x-auto no-scrollbar">
          <button
            type="button"
            onClick={() => setTypeFilter('ALL')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer select-none touch-manipulation whitespace-nowrap transition ${
              typeFilter === 'ALL'
                ? 'bg-[#0d7a55] text-[#ecfdf5]'
                : 'text-[#86b5a0] hover:text-[#d1fae5]'
            }`}
          >
            Semua ({items.length})
          </button>
          <button
            type="button"
            onClick={() => setTypeFilter('TUGAS')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer select-none touch-manipulation whitespace-nowrap transition ${
              typeFilter === 'TUGAS'
                ? 'bg-[#0d7a55] text-[#ecfdf5]'
                : 'text-[#86b5a0] hover:text-[#d1fae5]'
            }`}
          >
            Tugas Kuliah ({items.filter((i) => i.type === 'TUGAS').length})
          </button>
          <button
            type="button"
            onClick={() => setTypeFilter('PORTO')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer select-none touch-manipulation whitespace-nowrap transition ${
              typeFilter === 'PORTO'
                ? 'bg-[#0d7a55] text-[#ecfdf5]'
                : 'text-[#86b5a0] hover:text-[#d1fae5]'
            }`}
          >
            Portofolio ({items.filter((i) => i.type === 'PORTO').length})
          </button>
          <button
            type="button"
            onClick={() => setTypeFilter('BLOG')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer select-none touch-manipulation whitespace-nowrap transition ${
              typeFilter === 'BLOG'
                ? 'bg-[#0d7a55] text-[#ecfdf5]'
                : 'text-[#86b5a0] hover:text-[#d1fae5]'
            }`}
          >
            Blog & Jurnal ({items.filter((i) => i.type === 'BLOG').length})
          </button>
        </div>

        <div className="relative flex-1 max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#648d7c]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari item di admin..."
            className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl bg-[#081712] border border-[#163a2c] text-[#d1fae5] placeholder-[#4a6f5f] focus:outline-none focus:border-[#10b981]"
          />
        </div>
      </div>

      {/* Table / List */}
      <div className="rounded-2xl border border-[#163a2c] bg-[#081712]/80 overflow-hidden shadow-lg">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#05100c] text-[#6ee7b7] border-b border-[#163a2c]">
              <tr>
                <th className="px-4 py-3 font-semibold">Tipe & Judul</th>
                <th className="px-4 py-3 font-semibold">Mata Kuliah / Sumber</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Nilai</th>
                <th className="px-4 py-3 font-semibold text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#122e22]">
              {filtered.map((item) => (
                <tr key={item.id} className="hover:bg-[#0c241b]/60 transition">
                  {/* Tipe & Judul */}
                  <td className="px-4 py-3 max-w-xs">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-semibold bg-[#10b981]/10 text-[#6ee7b7] border border-[#10b981]/25">
                        {item.type === 'TUGAS' ? (
                          <GraduationCap className="w-3 h-3" />
                        ) : item.type === 'BLOG' ? (
                          <BookOpenText className="w-3 h-3" />
                        ) : (
                          <FolderGit2 className="w-3 h-3" />
                        )}
                        {item.type === 'TUGAS'
                          ? 'Tugas'
                          : item.type === 'BLOG'
                          ? 'Blog/Jurnal'
                          : 'Porto'}
                      </span>
                      <span className="text-[11px] text-[#648d7c]">{item.category}</span>
                    </div>
                    <Link
                      href={`/tugas/${item.slug}`}
                      className="font-semibold text-[#d1fae5] hover:text-[#34d399] line-clamp-1 flex items-center gap-1 group"
                    >
                      <span>{item.title}</span>
                      <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition shrink-0" />
                    </Link>
                  </td>

                  {/* Mata Kuliah / Dosen / Jurnal */}
                  <td className="px-4 py-3 text-[#a7f3d0]">
                    {item.type === 'TUGAS' || item.type === 'BLOG' ? (
                      <div>
                        <div className="font-medium text-[#d1fae5]">{item.subject || '-'}</div>
                        <div className="text-[11px] text-[#648d7c]">
                          {item.lecturer || (item.type === 'BLOG' ? 'Artikel Mandiri' : 'Belum diisi')}
                        </div>
                      </div>
                    ) : (
                      <span className="text-[#648d7c] italic">Proyek Mandiri</span>
                    )}
                  </td>

                  {/* Status Dropdown */}
                  <td className="px-4 py-3">
                    <select
                      value={item.status}
                      disabled={updatingId === item.id}
                      onChange={(e) => handleStatusChange(item.id, e.target.value as AssignmentStatus)}
                      className="px-2 py-1 rounded-lg bg-[#040d0a] border border-[#1a4d3a] text-xs text-[#d1fae5] focus:outline-none focus:border-[#10b981] cursor-pointer"
                    >
                      <option value="SIAP_DICEK">Siap Dicek</option>
                      <option value="REVISI">Perlu Revisi</option>
                      <option value="SELESAI">Selesai / Terbit</option>
                      <option value="DRAFT">Draft</option>
                    </select>
                  </td>

                  {/* Nilai */}
                  <td className="px-4 py-3">
                    {item.grade ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-semibold bg-[#10b981]/15 text-[#6ee7b7] border border-[#10b981]/25">
                        <Award className="w-3 h-3" />
                        {item.grade}
                      </span>
                    ) : (
                      <span className="text-[#4a6f5f]">-</span>
                    )}
                  </td>

                  {/* Actions */}
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        href={`/admin/edit/${item.id}`}
                        className="p-1.5 rounded-lg bg-[#0c241b] hover:bg-[#13382a] text-[#6ee7b7] hover:text-[#ecfdf5] border border-[#163a2c] transition"
                        title="Edit Data"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </Link>

                      <button
                        type="button"
                        onClick={() => handleDelete(item.id, item.title)}
                        disabled={deletingId === item.id}
                        className="p-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/20 transition disabled:opacity-50 cursor-pointer"
                        title="Hapus Item"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filtered.length === 0 && (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-[#648d7c]">
                    Tidak ada item yang ditemukan.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
