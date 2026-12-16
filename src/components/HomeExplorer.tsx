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
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 p-4 rounded-2xl bg-[#0f1e1b]/85 border border-[#1f3f38] backdrop-blur-md shadow-lg shadow-black/25">
        {/* Type Tabs */}
        <div className="flex items-center gap-1.5 p-1 bg-[#091311] rounded-xl border border-[#1b3831] overflow-x-auto no-scrollbar">
          <button
            type="button"
            onClick={() => handleTypeSelect('ALL')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap cursor-pointer select-none touch-manipulation transition-all duration-200 ${
              selectedType === 'ALL'
                ? 'bg-gradient-to-r from-[#3e8e7e] to-[#4aa391] text-[#edf7f5] shadow-md shadow-[#3e8e7e]/20'
                : 'text-[#8bb0a7] hover:text-[#dceee9] hover:bg-[#152a25]'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Semua</span>
            <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-black/25 text-[#dceee9]">
              {initialItems.length}
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleTypeSelect('TUGAS')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap cursor-pointer select-none touch-manipulation transition-all duration-200 ${
              selectedType === 'TUGAS'
                ? 'bg-[#3e8e7e] text-[#edf7f5] shadow-md shadow-[#3e8e7e]/20'
                : 'text-[#8bb0a7] hover:text-[#dceee9] hover:bg-[#152a25]'
            }`}
          >
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Tugas Kuliah</span>
            <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-black/25 text-[#dceee9]">
              {totalTugas}
            </span>
            {readyTugas > 0 && (
              <span
                className="w-2 h-2 rounded-full bg-[#5ea898] animate-pulse"
                title="Ada tugas siap dicek"
              />
            )}
          </button>

          <button
            type="button"
            onClick={() => handleTypeSelect('PORTO')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap cursor-pointer select-none touch-manipulation transition-all duration-200 ${
              selectedType === 'PORTO'
                ? 'bg-[#357a6c] text-[#edf7f5] shadow-md shadow-[#3e8e7e]/20'
                : 'text-[#8bb0a7] hover:text-[#dceee9] hover:bg-[#152a25]'
            }`}
          >
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>Portofolio</span>
            <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-black/25 text-[#dceee9]">
              {totalPorto}
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleTypeSelect('BLOG')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap cursor-pointer select-none touch-manipulation transition-all duration-200 ${
              selectedType === 'BLOG'
                ? 'bg-[#3e8e7e] text-[#edf7f5] shadow-md shadow-[#3e8e7e]/20'
                : 'text-[#8bb0a7] hover:text-[#dceee9] hover:bg-[#152a25]'
            }`}
          >
            <BookOpenText className="w-3.5 h-3.5" />
            <span>Blog & Jurnal</span>
            <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-black/25 text-[#dceee9]">
              {totalBlog}
            </span>
          </button>
        </div>

        {/* Search input & Admin Action */}
        <div className="flex items-center gap-2 flex-1 max-w-lg justify-end">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64887f]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari tugas, jurnal, mata kuliah, dosen, atau tech..."
              className="w-full pl-10 pr-8 py-2 text-xs rounded-xl bg-[#091311] border border-[#1f3f38] text-[#dceee9] placeholder-[#54766d] focus:outline-none focus:border-[#3e8e7e] focus:ring-1 focus:ring-[#3e8e7e] transition"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#64887f] hover:text-[#b5ddd4] cursor-pointer p-1"
              >
                âœ•
              </button>
            )}
          </div>

          {isAdmin ? (
            <Link
              href="/admin"
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-[#3e8e7e] hover:bg-[#4aa391] text-[#edf7f5] border border-[#3e8e7e]/30 shadow-md shadow-[#3e8e7e]/15 transition shrink-0 cursor-pointer"
              title="Dashboard Admin Hafidz"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Admin</span>
            </Link>
          ) : (
            <Link
              href="/login"
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium text-[#8bb0a7] hover:text-[#dceee9] bg-[#091311] hover:bg-[#152a25] border border-[#1f3f38] transition shrink-0 cursor-pointer"
              title="Login Admin Hafidz"
            >
              <Shield className="w-3.5 h-3.5 text-[#5ea898]" />
              <span className="hidden sm:inline">Login Admin</span>
            </Link>
          )}
        </div>
      </div>

      {/* Secondary Filters */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1.5 text-[#8bb0a7] font-medium">
            <Filter className="w-3.5 h-3.5 text-[#5ea898]" />
            <span>Filter Status:</span>
          </div>
          {(['ALL', 'SIAP_DICEK', 'REVISI', 'SELESAI'] as const).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1 rounded-lg border cursor-pointer select-none touch-manipulation transition ${
                statusFilter === st
                  ? 'bg-[#3e8e7e]/15 border-[#3e8e7e]/60 text-[#84c2b5] font-semibold shadow-sm'
                  : 'bg-[#0f1e1b]/70 border-[#1f3f38] text-[#8bb0a7] hover:text-[#dceee9] hover:bg-[#152a25]'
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
            <span className="text-[#8bb0a7]">Kategori:</span>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="px-3 py-1 rounded-lg bg-[#0f1e1b] border border-[#1f3f38] text-[#b5ddd4] focus:outline-none focus:border-[#3e8e7e] cursor-pointer"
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
        <div className="text-center py-16 px-4 rounded-3xl border border-dashed border-[#1f3f38] bg-[#0f1e1b]/35">
          <Sparkles className="w-10 h-10 text-[#346b5e] mx-auto mb-3" />
          <h4 className="text-base font-semibold text-[#b5ddd4]">
            Tidak ada tugas, portofolio, atau artikel yang sesuai
          </h4>
          <p className="text-xs text-[#64887f] mt-1 max-w-sm mx-auto">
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
              className="mt-4 px-4 py-1.5 rounded-lg text-xs font-medium bg-[#3e8e7e] hover:bg-[#4aa391] text-[#edf7f5] cursor-pointer transition"
            >
              Reset Semua Filter
            </button>
          )}
        </div>
      )}
    </section>
  );
}
