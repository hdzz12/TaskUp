'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import { Item, ItemType, AssignmentStatus } from '@/lib/types';
import { ItemCard } from './ItemCard';
import {
  Search,
  Filter,
  GraduationCap,
  FolderGit2,
  Sparkles,
  Layers,
  Shield,
  BookOpenText,
} from 'lucide-react';

interface Props {
  initialItems: Item[];
  isAdmin: boolean;
  defaultType?: string;
}

export function HomeExplorer({ initialItems, isAdmin, defaultType }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Read type from searchParams or defaultType
  const queryType = searchParams.get('type') ?? defaultType;
  const selectedType: ItemType | 'ALL' =
    queryType === 'TUGAS' || queryType === 'PORTO' || queryType === 'BLOG' ? queryType : 'ALL';

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<AssignmentStatus | 'ALL'>('ALL');
  const [categoryFilter, setCategoryFilter] = useState<string>('ALL');

  // Handler to change tab and update URL
  const handleTypeSelect = (newType: ItemType | 'ALL') => {
    const params = new URLSearchParams(searchParams.toString());
    if (newType === 'ALL') {
      params.delete('type');
    } else {
      params.set('type', newType);
    }
    const queryString = params.toString();
    const newUrl = queryString ? `${pathname}?${queryString}#karya` : `${pathname}#karya`;
    router.replace(newUrl, { scroll: false });
  };

  // Categories list
  const categories = useMemo(() => {
    const set = new Set<string>();
    initialItems.forEach((i) => {
      if (i.category) set.add(i.category);
    });
    return Array.from(set);
  }, [initialItems]);

  // Filtered items
  const filteredItems = useMemo(() => {
    return initialItems.filter((item) => {
      if (selectedType !== 'ALL' && item.type !== selectedType) return false;
      if (statusFilter !== 'ALL' && item.status !== statusFilter) return false;
      if (categoryFilter !== 'ALL' && item.category !== categoryFilter) return false;

      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        const inTitle = item.title.toLowerCase().includes(query);
        const inDesc = item.description.toLowerCase().includes(query);
        const inSummary = item.summary?.toLowerCase().includes(query) ?? false;
        const inSubject = item.subject?.toLowerCase().includes(query) ?? false;
        const inLecturer = item.lecturer?.toLowerCase().includes(query) ?? false;
        const inCategory = item.category.toLowerCase().includes(query);
        const inTech = item.techStack.toLowerCase().includes(query);

        if (
          !inTitle &&
          !inDesc &&
          !inSummary &&
          !inSubject &&
          !inLecturer &&
          !inCategory &&
          !inTech
        ) {
          return false;
        }
      }

      return true;
    });
  }, [initialItems, selectedType, statusFilter, categoryFilter, searchQuery]);

  // Counts
  const totalTugas = initialItems.filter((i) => i.type === 'TUGAS').length;
  const totalPorto = initialItems.filter((i) => i.type === 'PORTO').length;
  const totalBlog = initialItems.filter((i) => i.type === 'BLOG').length;
  const readyTugas = initialItems.filter(
    (i) => i.type === 'TUGAS' && i.status === 'SIAP_DICEK'
  ).length;

  return (
    <section id="karya" className="space-y-8 scroll-mt-24">
      {/* Search & Navigation Bar */}
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 p-4 rounded-2xl bg-[#081712]/85 border border-[#163a2c] backdrop-blur-md shadow-lg shadow-black/25">
        {/* Type Tabs */}
        <div className="flex items-center gap-1.5 p-1 bg-[#040d0a] rounded-xl border border-[#143528] overflow-x-auto no-scrollbar">
          <button
            type="button"
            onClick={() => handleTypeSelect('ALL')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap cursor-pointer select-none touch-manipulation transition-all duration-200 ${
              selectedType === 'ALL'
                ? 'bg-gradient-to-r from-[#0d7a55] to-[#109467] text-[#ecfdf5] shadow-md shadow-[#10b981]/20'
                : 'text-[#86b5a0] hover:text-[#d1fae5] hover:bg-[#0c241b]'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Semua</span>
            <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-black/25 text-[#d1fae5]">
              {initialItems.length}
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleTypeSelect('TUGAS')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap cursor-pointer select-none touch-manipulation transition-all duration-200 ${
              selectedType === 'TUGAS'
                ? 'bg-[#0d7a55] text-[#ecfdf5] shadow-md shadow-[#10b981]/20'
                : 'text-[#86b5a0] hover:text-[#d1fae5] hover:bg-[#0c241b]'
            }`}
          >
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Tugas Kuliah</span>
            <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-black/25 text-[#d1fae5]">
              {totalTugas}
            </span>
            {readyTugas > 0 && (
              <span
                className="w-2 h-2 rounded-full bg-[#34d399] animate-pulse"
                title="Ada tugas siap dicek"
              />
            )}
          </button>

          <button
            type="button"
            onClick={() => handleTypeSelect('PORTO')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap cursor-pointer select-none touch-manipulation transition-all duration-200 ${
              selectedType === 'PORTO'
                ? 'bg-[#0b6848] text-[#ecfdf5] shadow-md shadow-[#10b981]/20'
                : 'text-[#86b5a0] hover:text-[#d1fae5] hover:bg-[#0c241b]'
            }`}
          >
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>Portofolio</span>
            <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-black/25 text-[#d1fae5]">
              {totalPorto}
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleTypeSelect('BLOG')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap cursor-pointer select-none touch-manipulation transition-all duration-200 ${
              selectedType === 'BLOG'
                ? 'bg-[#0e855c] text-[#ecfdf5] shadow-md shadow-[#10b981]/20'
                : 'text-[#86b5a0] hover:text-[#d1fae5] hover:bg-[#0c241b]'
            }`}
          >
            <BookOpenText className="w-3.5 h-3.5" />
            <span>Blog & Jurnal</span>
            <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-black/25 text-[#d1fae5]">
              {totalBlog}
            </span>
          </button>
        </div>

        {/* Search input & Admin Action */}
        <div className="flex items-center gap-2 flex-1 max-w-lg justify-end">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#648d7c]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari tugas, jurnal, mata kuliah, dosen, atau tech..."
              className="w-full pl-10 pr-8 py-2 text-xs rounded-xl bg-[#040d0a] border border-[#163a2c] text-[#d1fae5] placeholder-[#527868] focus:outline-none focus:border-[#10b981] focus:ring-1 focus:ring-[#10b981] transition"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#648d7c] hover:text-[#a7f3d0] cursor-pointer p-1"
              >
                ✕
              </button>
            )}
          </div>

          {isAdmin ? (
            <Link
              href="/admin"
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-[#0d7a55] hover:bg-[#109467] text-[#ecfdf5] border border-[#10b981]/30 shadow-md shadow-[#10b981]/15 transition shrink-0 cursor-pointer"
              title="Dashboard Admin Hafidz"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Admin</span>
            </Link>
          ) : (
            <Link
              href="/login"
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium text-[#86b5a0] hover:text-[#d1fae5] bg-[#040d0a] hover:bg-[#0c241b] border border-[#163a2c] transition shrink-0 cursor-pointer"
              title="Login Admin Hafidz"
            >
              <Shield className="w-3.5 h-3.5 text-[#34d399]" />
              <span className="hidden sm:inline">Login Admin</span>
            </Link>
          )}
        </div>
      </div>

      {/* Secondary Filters */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1.5 text-[#86b5a0] font-medium">
            <Filter className="w-3.5 h-3.5 text-[#34d399]" />
            <span>Filter Status:</span>
          </div>
          {(['ALL', 'SIAP_DICEK', 'REVISI', 'SELESAI'] as const).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1 rounded-lg border cursor-pointer select-none touch-manipulation transition ${
                statusFilter === st
                  ? 'bg-[#10b981]/15 border-[#10b981]/60 text-[#6ee7b7] font-semibold shadow-sm'
                  : 'bg-[#081712]/70 border-[#163a2c] text-[#86b5a0] hover:text-[#d1fae5] hover:bg-[#0c241b]'
              }`}
            >
              {st === 'ALL'
                ? 'Semua'
                : st === 'SIAP_DICEK'
                ? 'Siap Dicek'
                : st === 'REVISI'
                ? 'Perlu Revisi'
                : 'Selesai'}
            </button>
          ))}
        </div>

        {categories.length > 0 && (
          <div className="flex items-center gap-2">
            <span className="text-[#86b5a0]">Kategori:</span>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="px-3 py-1 rounded-lg bg-[#081712] border border-[#163a2c] text-[#a7f3d0] focus:outline-none focus:border-[#10b981] cursor-pointer"
            >
              <option value="ALL">Semua Kategori</option>
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Grid of Items */}
      {filteredItems.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <ItemCard key={item.id} item={item} isAdmin={isAdmin} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 px-4 rounded-3xl border border-dashed border-[#163a2c] bg-[#081712]/35">
          <Sparkles className="w-10 h-10 text-[#2b634b] mx-auto mb-3" />
          <h4 className="text-base font-semibold text-[#a7f3d0]">
            Tidak ada tugas, portofolio, atau artikel yang sesuai
          </h4>
          <p className="text-xs text-[#648d7c] mt-1 max-w-sm mx-auto">
            Coba ubah kata kunci pencarian atau sesuaikan pilihan filter tab di atas.
          </p>
          {(searchQuery || statusFilter !== 'ALL' || categoryFilter !== 'ALL' || selectedType !== 'ALL') && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setStatusFilter('ALL');
                setCategoryFilter('ALL');
                handleTypeSelect('ALL');
              }}
              className="mt-4 px-4 py-1.5 rounded-lg text-xs font-medium bg-[#0d7a55] hover:bg-[#109467] text-[#ecfdf5] cursor-pointer transition"
            >
              Reset Semua Filter
            </button>
          )}
        </div>
      )}
    </section>
  );
}
