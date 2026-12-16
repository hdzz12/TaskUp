'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Item, ItemType, AssignmentStatus } from '@/lib/types';
import {
  GraduationCap,
  FolderGit2,
  BookOpenText,
  Save,
  ArrowLeft,
  Link as LinkIcon,
  BookOpen,
  AlertCircle,
  Upload,
  FileText,
  CheckCircle2,
  Loader2,
  X,
  ExternalLink,
} from 'lucide-react';

interface Props {
  initialData?: Item;
  isEditing?: boolean;
}

const TUGAS_TEMPLATE = `### Deskripsi Tugas
Jelaskan gambaran umum tugas dan apa yang dikerjakan di sini.

### Fitur Utama
- Fitur 1
- Fitur 2

### Cara Menjalankan
1. Clone repo
2. Jalankan \`npm install\`
3. Jalankan \`npm run dev\`
`;

const BLOG_TEMPLATE = `### Identitas Jurnal / Sumber
- **Judul Asli**: ...
- **Penulis & Tahun**: ...
- **Penerbit / Konferensi**: ...

### Ringkasan & Latar Belakang
Jelaskan masalah utama yang dibahas dalam jurnal atau topik artikel ini.

### Metodologi & Poin Penting
- Poin utama 1
- Poin utama 2

### Hasil & Kesimpulan
> Tuliskan temuan utama serta opini atau catatan kritis terhadap jurnal ini.
`;

const PORTO_TEMPLATE = `### Tentang Proyek
Jelaskan latar belakang, tujuan, dan nilai guna dari proyek ini.

### Arsitektur & Teknologi
- **Frontend**: ...
- **Backend / Database**: ...

### Fitur Unggulan
- Fitur 1
- Fitur 2
`;

export function ItemForm({ initialData, isEditing = false }: Props) {
  const router = useRouter();

  const [type, setType] = useState<ItemType>(initialData?.type || 'TUGAS');
  const [title, setTitle] = useState(initialData?.title || '');
  const slug = initialData?.slug || '';
  const [category, setCategory] = useState(initialData?.category || 'Pemrograman Web');
  const [subject, setSubject] = useState(initialData?.subject || '');
  const [lecturer, setLecturer] = useState(initialData?.lecturer || '');
  const [semester, setSemester] = useState(initialData?.semester || 'Semester 4');
  const [status, setStatus] = useState<AssignmentStatus>(initialData?.status || 'SIAP_DICEK');
  const [grade, setGrade] = useState(initialData?.grade || '');
  const [lecturerFeedback, setLecturerFeedback] = useState(initialData?.lecturerFeedback || '');
  const [summary, setSummary] = useState(initialData?.summary || '');
  const [description, setDescription] = useState(initialData?.description || TUGAS_TEMPLATE);
  const [demoUrl, setDemoUrl] = useState(initialData?.demoUrl || '');
  const [repoUrl, setRepoUrl] = useState(initialData?.repoUrl || '');
  const [fileUrl, setFileUrl] = useState(initialData?.fileUrl || '');
  const [uploadingFile, setUploadingFile] = useState(false);
  const [uploadedInfo, setUploadedInfo] = useState<{ filename: string; size: number } | null>(null);

  const handleTypeSwitch = (newType: ItemType) => {
    setType(newType);
    if (!isEditing) {
      const isStillTemplate =
        description === TUGAS_TEMPLATE ||
        description === BLOG_TEMPLATE ||
        description === PORTO_TEMPLATE;
      if (isStillTemplate) {
        if (newType === 'BLOG') setDescription(BLOG_TEMPLATE);
        else if (newType === 'PORTO') setDescription(PORTO_TEMPLATE);
        else setDescription(TUGAS_TEMPLATE);
      }
      if (newType === 'BLOG' && (category === 'Pemrograman Web' || !category)) {
        setCategory('Resume Jurnal');
        setStatus('SELESAI');
      } else if (newType === 'TUGAS' && category === 'Resume Jurnal') {
        setCategory('Pemrograman Web');
        setStatus('SIAP_DICEK');
      }
    }
  };

  const handleDocumentUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const allowedExts = [
      '.pdf',
      '.doc',
      '.docx',
      '.ppt',
      '.pptx',
      '.xls',
      '.xlsx',
      '.txt',
      '.md',
      '.png',
      '.jpg',
      '.jpeg',
      '.webp',
    ];
    const lowerName = file.name.toLowerCase();
    const isAllowed = allowedExts.some((ext) => lowerName.endsWith(ext));

    if (!isAllowed) {
      alert(
        'Format file tidak didukung. Harap unggah PDF, Word (.doc/.docx), PowerPoint (.ppt/.pptx), Excel (.xls/.xlsx), Teks (.txt/.md), atau Gambar (.png/.jpg/.webp).'
      );
      return;
    }

    setUploadingFile(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) {
        alert(data.error || 'Gagal mengunggah berkas dokumen.');
        setUploadingFile(false);
        return;
      }

      setFileUrl(data.url);
      setUploadedInfo({
        filename: data.filename,
        size: data.size,
      });
    } catch {
      alert('Terjadi kesalahan koneksi saat mengunggah file.');
    } finally {
      setUploadingFile(false);
    }
  };

  // Tech stack as comma separated
  const initialTags = (() => {
    try {
      return JSON.parse(initialData?.techStack || '[]').join(', ');
    } catch {
      return initialData?.techStack || '';
    }
  })();
  const [techStackInput, setTechStackInput] = useState(
    initialTags || 'Next.js, TypeScript, Tailwind CSS'
  );

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    if (!title.trim()) {
      setError('Judul wajib diisi!');
      setLoading(false);
      return;
    }

    const tagsArray = techStackInput
      .split(',')
      .map((t: string) => t.trim())
      .filter((t: string) => t.length > 0);

    const hasAcademicMeta = type === 'TUGAS' || type === 'BLOG';

    const payload = {
      title,
      slug: slug.trim() ? slug.trim() : undefined,
      type,
      category,
      subject: hasAcademicMeta && subject.trim() ? subject.trim() : null,
      lecturer: hasAcademicMeta && lecturer.trim() ? lecturer.trim() : null,
      semester: hasAcademicMeta && semester.trim() ? semester.trim() : null,
      status,
      grade: grade.trim() ? grade.trim() : null,
      lecturerFeedback: lecturerFeedback.trim() ? lecturerFeedback.trim() : null,
      summary: summary.trim() ? summary.trim() : null,
      description,
      demoUrl: demoUrl.trim() ? demoUrl.trim() : null,
      repoUrl: repoUrl.trim() ? repoUrl.trim() : null,
      fileUrl: fileUrl.trim() ? fileUrl.trim() : null,
      techStack: JSON.stringify(tagsArray),
    };

    try {
      const url = isEditing && initialData ? `/api/items/${initialData.id}` : '/api/items';
      const method = isEditing ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Terjadi kesalahan saat menyimpan data.');
        setLoading(false);
        return;
      }

      router.push('/admin');
      router.refresh();
    } catch {
      setError('Gagal menghubungi server.');
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 max-w-4xl mx-auto">
      {error && (
        <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/25 text-rose-300 text-sm flex items-center gap-2">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Select Type: Tugas Kuliah vs Proyek Portofolio vs Blog & Resume Jurnal */}
      <div className="p-6 rounded-2xl bg-[#0f1e1b]/80 border border-[#1f3f38] space-y-3">
        <label className="block text-xs font-semibold text-[#b5ddd4] uppercase tracking-wider">
          Pilih Tipe Konten
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <button
            type="button"
            onClick={() => handleTypeSwitch('TUGAS')}
            className={`p-4 rounded-xl border flex items-start gap-3 text-left transition cursor-pointer ${
              type === 'TUGAS'
                ? 'bg-[#3e8e7e]/25 border-[#3e8e7e] text-[#edf7f5] shadow-lg shadow-[#3e8e7e]/10'
                : 'bg-[#091311] border-[#1f3f38] text-[#8bb0a7] hover:border-[#316659]'
            }`}
          >
            <div
              className={`p-2 rounded-lg shrink-0 ${
                type === 'TUGAS'
                  ? 'bg-[#3e8e7e] text-[#edf7f5]'
                  : 'bg-[#152a25] text-[#84c2b5]'
              }`}
            >
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <div className="font-semibold text-sm text-[#dceee9]">Tugas Kuliah</div>
              <div className="text-xs text-[#7ea39a] mt-0.5">
                Untuk diperiksa dosen: mata kuliah, status cek, dan feedback.
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => handleTypeSwitch('PORTO')}
            className={`p-4 rounded-xl border flex items-start gap-3 text-left transition cursor-pointer ${
              type === 'PORTO'
                ? 'bg-[#3e8e7e]/25 border-[#3e8e7e] text-[#edf7f5] shadow-lg shadow-[#3e8e7e]/10'
                : 'bg-[#091311] border-[#1f3f38] text-[#8bb0a7] hover:border-[#316659]'
            }`}
          >
            <div
              className={`p-2 rounded-lg shrink-0 ${
                type === 'PORTO'
                  ? 'bg-[#3e8e7e] text-[#edf7f5]'
                  : 'bg-[#152a25] text-[#84c2b5]'
              }`}
            >
              <FolderGit2 className="w-5 h-5" />
            </div>
            <div>
              <div className="font-semibold text-sm text-[#dceee9]">Portofolio</div>
              <div className="text-xs text-[#7ea39a] mt-0.5">
                Showcase proyek pribadi, studi kasus, & eksplorasi teknologi.
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => handleTypeSwitch('BLOG')}
            className={`p-4 rounded-xl border flex items-start gap-3 text-left transition cursor-pointer ${
              type === 'BLOG'
                ? 'bg-[#3e8e7e]/25 border-[#3e8e7e] text-[#edf7f5] shadow-lg shadow-[#3e8e7e]/10'
                : 'bg-[#091311] border-[#1f3f38] text-[#8bb0a7] hover:border-[#316659]'
            }`}
          >
            <div
              className={`p-2 rounded-lg shrink-0 ${
                type === 'BLOG'
                  ? 'bg-[#3e8e7e] text-[#edf7f5]'
                  : 'bg-[#152a25] text-[#84c2b5]'
              }`}
            >
              <BookOpenText className="w-5 h-5" />
            </div>
            <div>
              <div className="font-semibold text-sm text-[#dceee9]">Blog & Resume Jurnal</div>
              <div className="text-xs text-[#7ea39a] mt-0.5">
                Tulis resume jurnal ilmiah, ulasan paper, atau catatan kuliah.
              </div>
            </div>
          </button>
        </div>
      </div>

      {/* Main Info */}
      <div className="p-6 rounded-2xl bg-[#0f1e1b]/80 border border-[#1f3f38] space-y-4">
        <h3 className="text-sm font-bold text-[#b5ddd4]">Informasi Utama</h3>

        <div>
          <label className="block text-xs font-medium text-[#8bb0a7] mb-1">
            Judul{' '}
            {type === 'TUGAS'
              ? 'Tugas Kuliah'
              : type === 'BLOG'
              ? 'Artikel / Resume Jurnal'
              : 'Proyek'}{' '}
            *
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder={
              type === 'BLOG'
                ? 'Contoh: Resume Jurnal: Optimasi Smart Microgrid Berbasis IoT'
                : 'Contoh: Implementasi Algoritma Dijkstra Pada Rute Angkutan Kota'
            }
            required
            className="w-full px-4 py-2.5 text-sm rounded-xl bg-[#091311] border border-[#1f3f38] text-[#dceee9] placeholder-[#4b6b63] focus:outline-none focus:border-[#3e8e7e]"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-[#8bb0a7] mb-1">Kategori</label>
            <input
              type="text"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              placeholder={
                type === 'BLOG'
                  ? 'Contoh: Resume Jurnal, Review Paper, Catatan Kuliah'
                  : 'Contoh: Pemrograman Web, Sistem Tenaga, IoT, Jaringan'
              }
              className="w-full px-4 py-2.5 text-sm rounded-xl bg-[#091311] border border-[#1f3f38] text-[#dceee9] placeholder-[#4b6b63] focus:outline-none focus:border-[#3e8e7e]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#8bb0a7] mb-1">
              {type === 'BLOG' ? 'Status Publikasi / Review' : 'Status Pengerjaan'}
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as AssignmentStatus)}
              className="w-full px-4 py-2.5 text-sm rounded-xl bg-[#091311] border border-[#1f3f38] text-[#dceee9] focus:outline-none focus:border-[#3e8e7e]"
            >
              <option value="SIAP_DICEK">Siap Dicek Dosen (Menunggu Penilaian)</option>
              <option value="REVISI">Perlu Revisi</option>
              <option value="SELESAI">Selesai / Terbit</option>
              <option value="DRAFT">Draft Pengerjaan</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-[#8bb0a7] mb-1">
            Ringkasan Singkat (Summary)
          </label>
          <input
            type="text"
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            placeholder="1-2 kalimat ringkas untuk kartu tampilan di beranda..."
            className="w-full px-4 py-2.5 text-sm rounded-xl bg-[#091311] border border-[#1f3f38] text-[#dceee9] placeholder-[#4b6b63] focus:outline-none focus:border-[#3e8e7e]"
          />
        </div>
      </div>

      {/* Academic / Journal Fields (Shown for TUGAS or BLOG) */}
      {(type === 'TUGAS' || type === 'BLOG') && (
        <div className="p-6 rounded-2xl bg-[#122621]/60 border border-[#275047] space-y-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#84c2b5]">
            <BookOpen className="w-4 h-4" />
            <span>
              {type === 'BLOG'
                ? 'Identitas Jurnal & Referensi Akademik (Opsional)'
                : 'Detail Akademik & Dosen'}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-[#b5ddd4] mb-1">
                {type === 'BLOG' ? 'Mata Kuliah Terkait (Opsional)' : 'Mata Kuliah'}
              </label>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Contoh: Sistem Tenaga & Energi Terbarukan"
                className="w-full px-4 py-2.5 text-sm rounded-xl bg-[#091311] border border-[#1f3f38] text-[#dceee9] placeholder-[#4b6b63] focus:outline-none focus:border-[#3e8e7e]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#b5ddd4] mb-1">
                {type === 'BLOG'
                  ? 'Penulis / Penerbit Jurnal / Dosen'
                  : 'Dosen Pengampu'}
              </label>
              <input
                type="text"
                value={lecturer}
                onChange={(e) => setLecturer(e.target.value)}
                placeholder={
                  type === 'BLOG'
                    ? 'Contoh: IEEE Access / R. Pratama et al.'
                    : 'Contoh: Dr. Ir. Budi Santoso, M.Kom.'
                }
                className="w-full px-4 py-2.5 text-sm rounded-xl bg-[#091311] border border-[#1f3f38] text-[#dceee9] placeholder-[#4b6b63] focus:outline-none focus:border-[#3e8e7e]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#b5ddd4] mb-1">
                {type === 'BLOG' ? 'Tahun / Volume Jurnal' : 'Semester / Periode'}
              </label>
              <input
                type="text"
                value={semester}
                onChange={(e) => setSemester(e.target.value)}
                placeholder={
                  type === 'BLOG'
                    ? 'Contoh: Vol. 12, No. 3 (2025)'
                    : 'Contoh: Semester 4 (Genap 2025/2026)'
                }
                className="w-full px-4 py-2.5 text-sm rounded-xl bg-[#091311] border border-[#1f3f38] text-[#dceee9] placeholder-[#4b6b63] focus:outline-none focus:border-[#3e8e7e]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#b5ddd4] mb-1">
                Nilai dari Dosen (Opsional)
              </label>
              <input
                type="text"
                value={grade}
                onChange={(e) => setGrade(e.target.value)}
                placeholder="Contoh: A (95) atau Kosongkan"
                className="w-full px-4 py-2.5 text-sm rounded-xl bg-[#091311] border border-[#1f3f38] text-[#dceee9] placeholder-[#4b6b63] focus:outline-none focus:border-[#3e8e7e]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#b5ddd4] mb-1">
              Feedback / Catatan Dosen (Opsional)
            </label>
            <textarea
              rows={2}
              value={lecturerFeedback}
              onChange={(e) => setLecturerFeedback(e.target.value)}
              placeholder="Catatan hasil koreksi dari dosen pengampu..."
              className="w-full px-4 py-2.5 text-sm rounded-xl bg-[#091311] border border-[#1f3f38] text-[#dceee9] placeholder-[#4b6b63] focus:outline-none focus:border-[#3e8e7e]"
            />
          </div>
        </div>
      )}

      {/* External Links & Document Upload */}
      <div className="p-6 rounded-2xl bg-[#0f1e1b]/80 border border-[#1f3f38] space-y-5">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#b5ddd4]">
          <LinkIcon className="w-4 h-4 text-[#5ea898]" />
          <span>Upload Berkas Dokumen & Tautan Lampiran</span>
        </div>

        {/* Dedicated Multi-Format Document Upload Zone */}
        <div className="p-4 rounded-xl bg-[#091311] border border-dashed border-[#2c594e] space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label className="text-xs font-bold text-[#dceee9] flex items-center gap-2">
              <FileText className="w-4 h-4 text-[#5ea898]" />
              <span>
                Unggah Dokumen (PDF, Word, PPT, Excel, Gambar, Teks/MD)
              </span>
            </label>
            <span className="text-[11px] text-[#64887f]">Maksimal 50 MB</span>
          </div>

          {fileUrl ? (
            <div className="p-3 rounded-xl bg-[#142924] border border-[#3e8e7e]/35 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 overflow-hidden">
                <CheckCircle2 className="w-5 h-5 text-[#5ea898] shrink-0" />
                <div className="truncate">
                  <div className="text-xs font-semibold text-[#dceee9] truncate">
                    {uploadedInfo?.filename || fileUrl.split('/').pop() || 'Dokumen Terlampir'}
                  </div>
                  <div className="text-[11px] text-[#7ea39a] font-mono truncate">
                    {fileUrl}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 py-1.5 rounded-lg text-xs font-medium bg-[#0f1e1b] hover:bg-[#1a362f] text-[#b5ddd4] border border-[#275047] flex items-center gap-1 transition"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Cek Berkas</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setFileUrl('');
                    setUploadedInfo(null);
                  }}
                  className="p-1.5 rounded-lg text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 border border-rose-500/20 transition cursor-pointer"
                  title="Hapus berkas ini"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : (
            <div>
              <label
                className={`flex flex-col items-center justify-center p-6 rounded-xl border border-dashed border-[#275047] hover:border-[#3e8e7e]/60 bg-[#0f1e1b]/70 hover:bg-[#132622] cursor-pointer transition ${
                  uploadingFile ? 'opacity-50 pointer-events-none' : ''
                }`}
              >
                <input
                  type="file"
                  accept=".pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.txt,.md,.png,.jpg,.jpeg,.webp"
                  onChange={handleDocumentUpload}
                  disabled={uploadingFile}
                  className="hidden"
                />
                {uploadingFile ? (
                  <div className="flex items-center gap-2 text-[#5ea898] text-xs font-medium py-2">
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Sedang mengunggah berkas dokumen ke server...</span>
                  </div>
                ) : (
                  <div className="flex flex-col items-center text-center gap-1.5 py-1">
                    <div className="p-2.5 rounded-xl bg-[#3e8e7e]/20 text-[#5ea898] border border-[#3e8e7e]/30 mb-1">
                      <Upload className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-semibold text-[#dceee9]">
                      Klik di sini untuk memilih berkas dokumen dari laptop / HP
                    </span>
                    <span className="text-[11px] text-[#7ea39a]">
                      Mendukung PDF, Word (.docx), PowerPoint (.pptx), Excel (.xlsx), Gambar, dan Teks/Markdown
                    </span>
                  </div>
                )}
              </label>
            </div>
          )}

          {/* Option to manual URL (e.g. Google Drive) */}
          <div className="pt-2">
            <label className="block text-[11px] font-medium text-[#7ea39a] mb-1">
              Atau masukkan URL Berkas / Link Google Drive / Docs secara manual:
            </label>
            <input
              type="url"
              value={fileUrl}
              onChange={(e) => setFileUrl(e.target.value)}
              placeholder="https://drive.google.com/... atau /uploads/nama-dokumen.docx"
              className="w-full px-3.5 py-2 text-xs rounded-xl bg-[#0b1714] border border-[#1f3f38] text-[#dceee9] placeholder-[#4b6b63] focus:outline-none focus:border-[#3e8e7e] font-mono"
            />
          </div>
        </div>

        {/* Demo & Repo Links */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-[#8bb0a7] mb-1">
              {type === 'BLOG'
                ? 'Link Sumber Jurnal / DOI (Opsional)'
                : 'Link Live Demo (Opsional)'}
            </label>
            <input
              type="url"
              value={demoUrl}
              onChange={(e) => setDemoUrl(e.target.value)}
              placeholder="https://..."
              className="w-full px-4 py-2 text-xs rounded-xl bg-[#091311] border border-[#1f3f38] text-[#dceee9] placeholder-[#4b6b63] focus:outline-none focus:border-[#3e8e7e]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#8bb0a7] mb-1">
              Link Repositori GitHub (Source Code)
            </label>
            <input
              type="url"
              value={repoUrl}
              onChange={(e) => setRepoUrl(e.target.value)}
              placeholder="https://github.com/..."
              className="w-full px-4 py-2 text-xs rounded-xl bg-[#091311] border border-[#1f3f38] text-[#dceee9] placeholder-[#4b6b63] focus:outline-none focus:border-[#3e8e7e]"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-[#8bb0a7] mb-1">
            {type === 'BLOG'
              ? 'Kata Kunci / Topik (Pisahkan dengan koma)'
              : 'Tech Stack / Topik (Pisahkan dengan koma)'}
          </label>
          <input
            type="text"
            value={techStackInput}
            onChange={(e) => setTechStackInput(e.target.value)}
            placeholder="Next.js, TypeScript, Smart Grid, Resume Jurnal"
            className="w-full px-4 py-2 text-xs rounded-xl bg-[#091311] border border-[#1f3f38] text-[#dceee9] placeholder-[#4b6b63] focus:outline-none focus:border-[#3e8e7e]"
          />
        </div>
      </div>

      {/* Full Description Markdown */}
      <div className="p-6 rounded-2xl bg-[#0f1e1b]/80 border border-[#1f3f38] space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label className="block text-xs font-bold text-[#b5ddd4]">
            {type === 'BLOG'
              ? 'Isi Blog / Resume Jurnal Lengkap (Markdown didukung)'
              : 'Deskripsi & Dokumentasi Pengerjaan (Format Markdown didukung)'}
          </label>
          <span className="text-[11px] text-[#64887f]">
            Mendukung ## Heading, &gt; Kutipan, - List, [Link](url), dan ```code
          </span>
        </div>
        <textarea
          rows={12}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Tuliskan isi blog, resume jurnal, atau dokumentasi lengkap di sini..."
          className="w-full px-4 py-3 text-sm rounded-xl bg-[#091311] border border-[#1f3f38] text-[#dceee9] font-mono placeholder-[#4b6b63] focus:outline-none focus:border-[#3e8e7e] leading-relaxed"
        />
      </div>

      {/* Buttons */}
      <div className="flex items-center justify-between pt-4 border-t border-[#1f3f38]">
        <Link
          href="/admin"
          className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-medium text-[#8bb0a7] hover:text-[#dceee9] bg-[#0f1e1b] border border-[#1f3f38] transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Batal</span>
        </Link>

        <button
          type="submit"
          disabled={loading}
          className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-semibold bg-[#3e8e7e] hover:bg-[#4aa391] text-[#edf7f5] border border-[#3e8e7e]/30 shadow-lg shadow-[#3e8e7e]/20 transition disabled:opacity-50 cursor-pointer"
        >
          <Save className="w-4 h-4" />
          <span>
            {loading
              ? 'Menyimpan...'
              : isEditing
              ? 'Simpan Perubahan'
              : type === 'BLOG'
              ? 'Terbitkan Blog / Jurnal'
              : 'Terbitkan Tugas / Proyek'}
          </span>
        </button>
      </div>
    </form>
  );
}
