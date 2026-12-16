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
    <div className="min-h-screen flex flex-col bg-[var(--background)] text-[#d5ebe6]">
      <Navbar />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Back navigation & Admin Edit */}
        <div className="flex items-center justify-between mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#8bb0a7] hover:text-[#dceee9] transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Beranda</span>
          </Link>

          {isAdmin && (
            <Link
              href={`/admin/edit/${item.id}`}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-[#3e8e7e] hover:bg-[#4aa391] text-[#edf7f5] border border-[#3e8e7e]/30 shadow-md shadow-[#3e8e7e]/15 transition"
            >
              <Edit className="w-3.5 h-3.5" />
              <span>Edit Data (Admin)</span>
            </Link>
          )}
        </div>

        {/* Header / Badges */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold bg-[#3e8e7e]/15 text-[#84c2b5] border border-[#3e8e7e]/30">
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

            <span className="px-3 py-1 rounded-lg text-xs font-medium bg-[#0f1e1b] border border-[#1f3f38] text-[#b5ddd4]">
              {item.category}
            </span>

            {isBlog ? (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium bg-[#142924] border border-[#254c43] text-[#84c2b5]">
                <Clock3 className="w-3.5 h-3.5" />
                Estimasi {readMinutes} menit baca
              </span>
            ) : (
              <StatusBadge status={item.status} size="md" />
            )}

            {item.grade && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold bg-[#3e8e7e]/25 text-[#b5ddd4] border border-[#3e8e7e]/35">
                <Award className="w-4 h-4 text-[#5ea898]" />
                Nilai: {item.grade}
              </span>
            )}
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#dceee9] leading-tight">
            {item.title}
          </h1>

          {item.summary && (
            <p className="text-sm sm:text-base text-[#8bb0a7] leading-relaxed">
              {item.summary}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-4 text-xs text-[#7ea39a] pt-1">
            <span className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#5ea898]" />
              Diunggah:{' '}
              {new Date(item.createdAt).toLocaleDateString('id-ID', { dateStyle: 'long' })}
            </span>
            {item.semester && (
              <span>
                • {isBlog ? 'Edisi / Tahun:' : 'Periode:'}{' '}
                <strong className="text-[#b5ddd4]">{item.semester}</strong>
              </span>
            )}
          </div>
        </div>

        {/* Academic / Journal Verification Card */}
        {(isTugas || isBlog) && (item.subject || item.lecturer || item.lecturerFeedback) && (
          <div className="mt-8 p-6 rounded-2xl bg-gradient-to-br from-[#122420] via-[#0f1e1b] to-[#0b1714] border border-[#1f3f38] shadow-xl space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#84c2b5] pb-3 border-b border-[#1b3831]">
              {isBlog ? (
                <BookOpenText className="w-4 h-4 text-[#5ea898]" />
              ) : (
                <GraduationCap className="w-4 h-4 text-[#5ea898]" />
              )}
              <span>
                {isBlog
                  ? 'Informasi Jurnal & Referensi'
                  : 'Informasi Verifikasi Akademik'}
              </span>
            </div>

            {(item.subject || item.lecturer) && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div className="flex items-start gap-3 p-3 rounded-xl bg-[#091311] border border-[#1b3831]">
                  <BookOpen className="w-4 h-4 text-[#5ea898] mt-0.5 shrink-0" />
                  <div>
                    <div className="text-xs text-[#7ea39a]">
                      {isBlog ? 'Mata Kuliah Terkait' : 'Mata Kuliah'}
                    </div>
                    <div className="font-semibold text-[#dceee9] mt-0.5">
                      {item.subject || '-'}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-xl bg-[#091311] border border-[#1b3831]">
                  <UserCheck className="w-4 h-4 text-[#5ea898] mt-0.5 shrink-0" />
                  <div>
                    <div className="text-xs text-[#7ea39a]">
                      {isBlog ? 'Penulis / Sumber Jurnal' : 'Dosen Pengampu'}
                    </div>
                    <div className="font-semibold text-[#dceee9] mt-0.5">
                      {item.lecturer || '-'}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Lecturer Feedback / Review note */}
            {item.lecturerFeedback && (
              <div className="p-4 rounded-xl bg-[#142924]/70 border border-[#3e8e7e]/25 space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#84c2b5]">
                  <MessageSquareQuote className="w-4 h-4" />
                  <span>Catatan & Umpan Balik Dosen:</span>
                </div>
                <p className="text-xs sm:text-sm text-[#c5dfd9] leading-relaxed italic">
                  &ldquo;{item.lecturerFeedback}&rdquo;
                </p>
              </div>
            )}
          </div>
        )}

        {/* Primary Action Buttons Bar */}
        <div className="mt-8 p-4 rounded-2xl bg-[#0f1e1b]/70 border border-[#1f3f38] flex flex-wrap items-center gap-3">
          {item.demoUrl && (
            <a
              href={item.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold bg-[#3e8e7e] hover:bg-[#4aa391] text-[#edf7f5] border border-[#3e8e7e]/30 shadow-lg shadow-[#3e8e7e]/15 transition"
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
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold bg-[#152a25] hover:bg-[#1d4038] text-[#dceee9] border border-[#275047] transition"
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
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold bg-[#152a25] hover:bg-[#1d4038] text-[#b5ddd4] border border-[#275047] transition"
            >
              <FileText className="w-4 h-4 text-[#5ea898]" />
              <span>Buka Dokumen Lampiran</span>
            </a>
          )}

          {!item.demoUrl && !item.repoUrl && !item.fileUrl && (
            <span className="text-xs text-[#64887f] italic">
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
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#8bb0a7] flex items-center gap-2 mb-3">
              <Tag className="w-3.5 h-3.5 text-[#5ea898]" />
              <span>{isBlog ? 'Topik & Kata Kunci' : 'Teknologi & Alat yang Digunakan'}</span>
            </h4>
            <div className="flex flex-wrap gap-2">
              {tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 rounded-lg text-xs font-mono font-medium bg-[#0f1e1b] border border-[#1f3f38] text-[#84c2b5]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Full Markdown Description / Article Body */}
        <div className="mt-10 pt-8 border-t border-[#1b3831]">
          <h2 className="text-lg font-bold text-[#b5ddd4] mb-4">
            {isBlog ? 'Isi Artikel & Resume Jurnal' : 'Deskripsi & Dokumentasi Pengerjaan'}
          </h2>
          <div className="p-6 sm:p-8 rounded-2xl bg-[#0f1e1b]/60 border border-[#1f3f38]">
            <MarkdownViewer content={item.description} />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
