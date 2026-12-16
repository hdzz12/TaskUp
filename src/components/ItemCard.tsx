import Link from 'next/link';
import { Item, estimateReadingTime } from '@/lib/types';
import { StatusBadge } from './StatusBadge';
import { GithubIcon } from './SocialIcons';
import {
  ExternalLink,
  FileText,
  GraduationCap,
  FolderGit2,
  BookOpen,
  UserCheck,
  Award,
  BookOpenText,
  Clock3,
} from 'lucide-react';

interface Props {
  item: Item;
  isAdmin?: boolean;
}

export function ItemCard({ item, isAdmin }: Props) {
  let tags: string[] = [];
  try {
    tags = JSON.parse(item.techStack || '[]');
  } catch {
    tags = item.techStack ? item.techStack.split(',').map((s) => s.trim()) : [];
  }

  const isTugas = item.type === 'TUGAS';
  const isBlog = item.type === 'BLOG';
  const readMinutes = isBlog ? estimateReadingTime(item.description) : 0;

  return (
    <div className="group relative flex flex-col justify-between rounded-2xl border border-[#1f3f38] bg-[#0f1e1b]/75 p-6 backdrop-blur-sm transition-all duration-300 hover:border-[#32685b] hover:bg-[#132622]/90 hover:shadow-xl hover:shadow-[#3e8e7e]/10">
      <div>
        {/* Top Badges */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold border ${
                isTugas
                  ? 'bg-[#3e8e7e]/10 text-[#84c2b5] border-[#3e8e7e]/25'
                  : isBlog
                  ? 'bg-[#5ea898]/15 text-[#b5ddd4] border-[#5ea898]/30'
                  : 'bg-[#3e8e7e]/20 text-[#84c2b5] border-[#3e8e7e]/40'
              }`}
            >
              {isTugas ? (
                <>
                  <GraduationCap className="w-3.5 h-3.5" />
                  Tugas Kuliah
                </>
              ) : isBlog ? (
                <>
                  <BookOpenText className="w-3.5 h-3.5" />
                  Blog & Jurnal
                </>
              ) : (
                <>
                  <FolderGit2 className="w-3.5 h-3.5" />
                  Portofolio
                </>
              )}
            </span>

            <span className="text-xs text-[#88ada4] px-2 py-0.5 rounded bg-[#152a25] border border-[#1f3f38]">
              {item.category}
            </span>
          </div>

          {isBlog ? (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#152a25] text-[#84c2b5] border border-[#244a42]">
              <Clock3 className="w-3 h-3" />
              {readMinutes} mnt baca
            </span>
          ) : (
            <StatusBadge status={item.status} />
          )}
        </div>

        {/* Title */}
        <Link href={`/tugas/${item.slug}`} className="block transition">
          <h3 className="text-lg font-bold text-[#dceee9] group-hover:text-[#5ea898] transition line-clamp-2">
            {item.title}
          </h3>
        </Link>

        {/* Academic / Journal Details */}
        {(isTugas || isBlog) && (item.subject || item.lecturer) && (
          <div className="mt-3 p-3 rounded-xl bg-[#0b1714]/90 border border-[#1b3831] space-y-1.5 text-xs">
            {item.subject && (
              <div className="flex items-center gap-2 text-[#b5ddd4]">
                <BookOpen className="w-3.5 h-3.5 text-[#5ea898] shrink-0" />
                <span className="font-medium text-[#7ea39a]">Mata Kuliah:</span>
                <span className="text-[#dceee9] font-medium truncate">{item.subject}</span>
              </div>
            )}
            {item.lecturer && (
              <div className="flex items-center gap-2 text-[#b5ddd4]">
                <UserCheck className="w-3.5 h-3.5 text-[#5ea898] shrink-0" />
                <span className="font-medium text-[#7ea39a]">
                  {isBlog ? 'Sumber / Penulis:' : 'Dosen Pengampu:'}
                </span>
                <span className="text-[#dceee9] truncate">{item.lecturer}</span>
              </div>
            )}
            {item.semester && (
              <div className="text-[#7ea39a] pl-5.5 text-[11px]">
                {isBlog ? 'Edisi / Tahun:' : 'Periode:'}{' '}
                <span className="text-[#b5ddd4]">{item.semester}</span>
              </div>
            )}
          </div>
        )}

        {/* Grade Badge if available */}
        {item.grade && (
          <div className="mt-3 flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#3e8e7e]/10 border border-[#3e8e7e]/25 text-[#84c2b5] text-xs font-semibold">
            <Award className="w-4 h-4" />
            <span>Nilai Dosen: {item.grade}</span>
          </div>
        )}

        {/* Summary Description */}
        <p className="mt-3 text-sm text-[#8bb0a7] line-clamp-3 leading-relaxed">
          {item.summary || item.description.replace(/[#*`>]/g, '').slice(0, 160)}
        </p>

        {/* Tech Stack / Keyword Tags */}
        {tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {tags.slice(0, 5).map((t, idx) => (
              <span
                key={idx}
                className="px-2 py-0.5 rounded text-[11px] font-mono bg-[#152a25] text-[#84c2b5] border border-[#244a42]"
              >
                {t}
              </span>
            ))}
            {tags.length > 5 && (
              <span className="px-1.5 py-0.5 rounded text-[11px] font-mono text-[#64887f]">
                +{tags.length - 5}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="mt-6 pt-4 border-t border-[#1b3831] flex items-center justify-between gap-2">
        <Link
          href={`/tugas/${item.slug}`}
          className="text-xs font-semibold text-[#5ea898] hover:text-[#84c2b5] flex items-center gap-1 group/btn"
        >
          <span>{isBlog ? 'Baca Artikel & Resume' : 'Detail Lengkap'}</span>
          <span className="group-hover/btn:translate-x-0.5 transition-transform">â†’</span>
        </Link>

        <div className="flex items-center gap-1.5">
          {item.demoUrl && (
            <a
              href={item.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 rounded-lg bg-[#152a25] hover:bg-[#1d4038] text-[#8bb0a7] hover:text-[#dceee9] border border-[#1f3f38] transition"
              title={isBlog ? 'Lihat Sumber Jurnal' : 'Lihat Live Preview'}
            >
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
          {item.repoUrl && (
            <a
              href={item.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 rounded-lg bg-[#152a25] hover:bg-[#1d4038] text-[#8bb0a7] hover:text-[#dceee9] border border-[#1f3f38] transition"
              title="Source Code GitHub"
            >
              <GithubIcon className="w-3.5 h-3.5" />
            </a>
          )}
          {item.fileUrl && (
            <a
              href={item.fileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 rounded-lg bg-[#152a25] hover:bg-[#1d4038] text-[#84c2b5] hover:text-[#dceee9] border border-[#1f3f38] transition"
              title="Dokumen / Berkas Lampiran"
            >
              <FileText className="w-3.5 h-3.5" />
            </a>
          )}
          {isAdmin && (
            <Link
              href={`/admin/edit/${item.id}`}
              className="px-2.5 py-1 rounded-md bg-[#3e8e7e]/30 text-[#84c2b5] hover:bg-[#3e8e7e]/50 text-[11px] font-medium border border-[#3e8e7e]/30 transition ml-1"
            >
              Edit
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
