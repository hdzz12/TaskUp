import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { StatusBadge } from '@/components/StatusBadge';
import { MarkdownViewer } from '@/components/MarkdownViewer';
import { DocumentViewer } from '@/components/DocumentViewer';
import { GithubIcon } from '@/components/SocialIcons';
import { getItemBySlug } from '@/lib/data';
import { isAdminAuthenticated } from '@/lib/auth';
import { estimateReadingTime } from '@/lib/types';
import {
  ArrowLeft,
  Calendar,
  ExternalLink,
  FileText,
  BookOpen,
  UserCheck,
  Award,
  MessageSquareQuote,
  GraduationCap,
  FolderGit2,
  BookOpenText,
  Clock3,
  Edit,
  Tag,
} from 'lucide-react';

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function TugasDetailPage({ params }: Props) {
  const { slug } = await params;
  const item = await getItemBySlug(slug);

  if (!item) {
    notFound();
  }

  const isAdmin = await isAdminAuthenticated();
  const isTugas = item.type === 'TUGAS';
  const isBlog = item.type === 'BLOG';
  const readMinutes = isBlog ? estimateReadingTime(item.description) : 0;

  let tags: string[] = [];
  try {
    tags = JSON.parse(item.techStack || '[]');
  } catch {
    tags = item.techStack ? item.techStack.split(',').map((s) => s.trim()) : [];
  }

  return (
    <div className="min-h-screen flex flex-col bg-[var(--background)] text-[#d8efe4]">
      <Navbar />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Back navigation & Admin Edit */}
        <div className="flex items-center justify-between mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#86b5a0] hover:text-[#d1fae5] transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Beranda</span>
          </Link>

          {isAdmin && (
            <Link
              href={`/admin/edit/${item.id}`}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-[#0d7a55] hover:bg-[#109467] text-[#ecfdf5] border border-[#10b981]/30 shadow-md shadow-[#10b981]/15 transition"
            >
              <Edit className="w-3.5 h-3.5" />
              <span>Edit Data (Admin)</span>
            </Link>
          )}
        </div>

        {/* Header / Badges */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold bg-[#10b981]/15 text-[#6ee7b7] border border-[#10b981]/30">
              {isTugas ? (
                <>
                  <GraduationCap className="w-4 h-4" />
                  Tugas Kuliah
                </>
              ) : isBlog ? (
                <>
                  <BookOpenText className="w-4 h-4" />
                  Blog & Resume Jurnal
                </>
              ) : (
                <>
                  <FolderGit2 className="w-4 h-4" />
                  Proyek Portofolio
                </>
              )}
            </span>

            <span className="px-3 py-1 rounded-lg text-xs font-medium bg-[#081712] border border-[#163a2c] text-[#a7f3d0]">
              {item.category}
            </span>

            {isBlog ? (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium bg-[#0b241a] border border-[#194a36] text-[#6ee7b7]">
                <Clock3 className="w-3.5 h-3.5" />
                Estimasi {readMinutes} menit baca
              </span>
            ) : (
              <StatusBadge status={item.status} size="md" />
            )}

            {item.grade && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold bg-[#0d7a55]/25 text-[#a7f3d0] border border-[#10b981]/35">
                <Award className="w-4 h-4 text-[#34d399]" />
                Nilai: {item.grade}
              </span>
            )}
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#d1fae5] leading-tight">
            {item.title}
          </h1>

          {item.summary && (
            <p className="text-sm sm:text-base text-[#86b5a0] leading-relaxed">
              {item.summary}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-4 text-xs text-[#7ea896] pt-1">
            <span className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#34d399]" />
              Diunggah:{' '}
              {new Date(item.createdAt).toLocaleDateString('id-ID', { dateStyle: 'long' })}
            </span>
            {item.semester && (
              <span>
                • {isBlog ? 'Edisi / Tahun:' : 'Periode:'}{' '}
                <strong className="text-[#a7f3d0]">{item.semester}</strong>
              </span>
            )}
          </div>
        </div>

        {/* Academic / Journal Verification Card */}
        {(isTugas || isBlog) && (item.subject || item.lecturer || item.lecturerFeedback) && (
          <div className="mt-8 p-6 rounded-2xl bg-gradient-to-br from-[#0a1f18] via-[#081712] to-[#05100c] border border-[#163a2c] shadow-xl space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#6ee7b7] pb-3 border-b border-[#143528]">
              {isBlog ? (
                <BookOpenText className="w-4 h-4 text-[#34d399]" />
              ) : (
                <GraduationCap className="w-4 h-4 text-[#34d399]" />
              )}
              <span>
                {isBlog
                  ? 'Informasi Jurnal & Referensi'
                  : 'Informasi Verifikasi Akademik'}
              </span>
            </div>

            {(item.subject || item.lecturer) && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div className="flex items-start gap-3 p-3 rounded-xl bg-[#040d0a] border border-[#143528]">
                  <BookOpen className="w-4 h-4 text-[#34d399] mt-0.5 shrink-0" />
                  <div>
                    <div className="text-xs text-[#7ea896]">
                      {isBlog ? 'Mata Kuliah Terkait' : 'Mata Kuliah'}
                    </div>
                    <div className="font-semibold text-[#d1fae5] mt-0.5">
                      {item.subject || '-'}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-xl bg-[#040d0a] border border-[#143528]">
                  <UserCheck className="w-4 h-4 text-[#34d399] mt-0.5 shrink-0" />
                  <div>
                    <div className="text-xs text-[#7ea896]">
                      {isBlog ? 'Penulis / Sumber Jurnal' : 'Dosen Pengampu'}
                    </div>
                    <div className="font-semibold text-[#d1fae5] mt-0.5">
                      {item.lecturer || '-'}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Lecturer Feedback / Review note */}
            {item.lecturerFeedback && (
              <div className="p-4 rounded-xl bg-[#0b241a]/70 border border-[#10b981]/25 space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#6ee7b7]">
                  <MessageSquareQuote className="w-4 h-4" />
                  <span>Catatan & Umpan Balik Dosen:</span>
                </div>
                <p className="text-xs sm:text-sm text-[#c3e6d6] leading-relaxed italic">
                  &ldquo;{item.lecturerFeedback}&rdquo;
                </p>
              </div>
            )}
          </div>
        )}

        {/* Primary Action Buttons Bar */}
        <div className="mt-8 p-4 rounded-2xl bg-[#081712]/70 border border-[#163a2c] flex flex-wrap items-center gap-3">
          {item.demoUrl && (
            <a
              href={item.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold bg-[#0d7a55] hover:bg-[#109467] text-[#ecfdf5] border border-[#10b981]/30 shadow-lg shadow-[#10b981]/15 transition"
            >
              <ExternalLink className="w-4 h-4" />
              <span>{isBlog ? 'Buka Sumber Jurnal / DOI' : 'Buka Demo / Live Preview'}</span>
            </a>
          )}

          {item.repoUrl && (
            <a
              href={item.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold bg-[#0c241b] hover:bg-[#13382a] text-[#d1fae5] border border-[#1a4d3a] transition"
            >
              <GithubIcon className="w-4 h-4" />
              <span>Repositori GitHub (Source Code)</span>
            </a>
          )}

          {item.fileUrl && (
            <a
              href={item.fileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold bg-[#0c241b] hover:bg-[#13382a] text-[#a7f3d0] border border-[#1a4d3a] transition"
            >
              <FileText className="w-4 h-4 text-[#34d399]" />
              <span>Buka Dokumen Lampiran</span>
            </a>
          )}

          {!item.demoUrl && !item.repoUrl && !item.fileUrl && (
            <span className="text-xs text-[#648d7c] italic">
              {isBlog
                ? 'Artikel resume ditulis langsung di bawah ini.'
                : 'Tidak ada tautan berkas eksternal untuk tugas ini.'}
            </span>
          )}
        </div>

        {/* Embedded Interactive Document Reader */}
        {item.fileUrl && (
          <div className="mt-6">
            <DocumentViewer fileUrl={item.fileUrl} title={item.title} />
          </div>
        )}

        {/* Tech Stack / Keywords */}
        {tags.length > 0 && (
          <div className="mt-8">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#86b5a0] flex items-center gap-2 mb-3">
              <Tag className="w-3.5 h-3.5 text-[#34d399]" />
              <span>{isBlog ? 'Topik & Kata Kunci' : 'Teknologi & Alat yang Digunakan'}</span>
            </h4>
            <div className="flex flex-wrap gap-2">
              {tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 rounded-lg text-xs font-mono font-medium bg-[#081712] border border-[#163a2c] text-[#6ee7b7]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Full Markdown Description / Article Body */}
        <div className="mt-10 pt-8 border-t border-[#143528]">
          <h2 className="text-lg font-bold text-[#a7f3d0] mb-4">
            {isBlog ? 'Isi Artikel & Resume Jurnal' : 'Deskripsi & Dokumentasi Pengerjaan'}
          </h2>
          <div className="p-6 sm:p-8 rounded-2xl bg-[#081712]/60 border border-[#163a2c]">
            <MarkdownViewer content={item.description} />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
