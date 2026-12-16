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
    <div className="group relative flex flex-col justify-between rounded-2xl border border-[#163a2c] bg-[#081712]/75 p-6 backdrop-blur-sm transition-all duration-300 hover:border-[#246149] hover:bg-[#0b1f18]/90 hover:shadow-xl hover:shadow-[#10b981]/10">
      <div>
        {/* Top Badges */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold border ${
                isTugas
                  ? 'bg-[#10b981]/10 text-[#6ee7b7] border-[#10b981]/25'
                  : isBlog
                  ? 'bg-[#34d399]/15 text-[#a7f3d0] border-[#34d399]/30'
                  : 'bg-[#0d7a55]/20 text-[#6ee7b7] border-[#0d7a55]/40'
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

            <span className="text-xs text-[#88b3a1] px-2 py-0.5 rounded bg-[#0c241b] border border-[#163a2c]">
              {item.category}
            </span>
          </div>

          {isBlog ? (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#0c241b] text-[#6ee7b7] border border-[#194735]">
              <Clock3 className="w-3 h-3" />
              {readMinutes} mnt baca
            </span>
          ) : (
            <StatusBadge status={item.status} />
          )}
        </div>

        {/* Title */}
        <Link href={`/tugas/${item.slug}`} className="block transition">
          <h3 className="text-lg font-bold text-[#d1fae5] group-hover:text-[#34d399] transition line-clamp-2">
            {item.title}
          </h3>
        </Link>

        {/* Academic / Journal Details */}
        {(isTugas || isBlog) && (item.subject || item.lecturer) && (
          <div className="mt-3 p-3 rounded-xl bg-[#05110c]/90 border border-[#143528] space-y-1.5 text-xs">
            {item.subject && (
              <div className="flex items-center gap-2 text-[#a7f3d0]">
                <BookOpen className="w-3.5 h-3.5 text-[#34d399] shrink-0" />
                <span className="font-medium text-[#7ea896]">Mata Kuliah:</span>
                <span className="text-[#d1fae5] font-medium truncate">{item.subject}</span>
              </div>
            )}
            {item.lecturer && (
              <div className="flex items-center gap-2 text-[#a7f3d0]">
                <UserCheck className="w-3.5 h-3.5 text-[#34d399] shrink-0" />
                <span className="font-medium text-[#7ea896]">
                  {isBlog ? 'Sumber / Penulis:' : 'Dosen Pengampu:'}
                </span>
                <span className="text-[#d1fae5] truncate">{item.lecturer}</span>
              </div>
            )}
            {item.semester && (
              <div className="text-[#7ea896] pl-5.5 text-[11px]">
                {isBlog ? 'Edisi / Tahun:' : 'Periode:'}{' '}
                <span className="text-[#a7f3d0]">{item.semester}</span>
              </div>
            )}
          </div>
        )}

        {/* Grade Badge if available */}
        {item.grade && (
          <div className="mt-3 flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#10b981]/10 border border-[#10b981]/25 text-[#6ee7b7] text-xs font-semibold">
            <Award className="w-4 h-4" />
            <span>Nilai Dosen: {item.grade}</span>
          </div>
        )}

        {/* Summary Description */}
        <p className="mt-3 text-sm text-[#86b5a0] line-clamp-3 leading-relaxed">
          {item.summary || item.description.replace(/[#*`>]/g, '').slice(0, 160)}
        </p>

        {/* Tech Stack / Keyword Tags */}
        {tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {tags.slice(0, 5).map((t, idx) => (
              <span
                key={idx}
                className="px-2 py-0.5 rounded text-[11px] font-mono bg-[#0c241b] text-[#6ee7b7] border border-[#194735]"
              >
                {t}
              </span>
            ))}
            {tags.length > 5 && (
              <span className="px-1.5 py-0.5 rounded text-[11px] font-mono text-[#648d7c]">
                +{tags.length - 5}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="mt-6 pt-4 border-t border-[#143528] flex items-center justify-between gap-2">
        <Link
          href={`/tugas/${item.slug}`}
          className="text-xs font-semibold text-[#34d399] hover:text-[#6ee7b7] flex items-center gap-1 group/btn"
        >
          <span>{isBlog ? 'Baca Artikel & Resume' : 'Detail Lengkap'}</span>
          <span className="group-hover/btn:translate-x-0.5 transition-transform">→</span>
        </Link>

        <div className="flex items-center gap-1.5">
          {item.demoUrl && (
            <a
              href={item.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 rounded-lg bg-[#0c241b] hover:bg-[#13382a] text-[#86b5a0] hover:text-[#d1fae5] border border-[#163a2c] transition"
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
              className="p-1.5 rounded-lg bg-[#0c241b] hover:bg-[#13382a] text-[#86b5a0] hover:text-[#d1fae5] border border-[#163a2c] transition"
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
              className="p-1.5 rounded-lg bg-[#0c241b] hover:bg-[#13382a] text-[#6ee7b7] hover:text-[#d1fae5] border border-[#163a2c] transition"
              title="Dokumen / Berkas Lampiran"
            >
              <FileText className="w-3.5 h-3.5" />
            </a>
          )}
          {isAdmin && (
            <Link
              href={`/admin/edit/${item.id}`}
              className="px-2.5 py-1 rounded-md bg-[#0d7a55]/30 text-[#6ee7b7] hover:bg-[#0d7a55]/50 text-[11px] font-medium border border-[#10b981]/30 transition ml-1"
            >
              Edit
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
