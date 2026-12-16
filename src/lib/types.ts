export type ItemType = 'TUGAS' | 'PORTO' | 'BLOG';

export type AssignmentStatus = 'DRAFT' | 'SIAP_DICEK' | 'REVISI' | 'SELESAI';

export interface Item {
  id: string;
  title: string;
  slug: string;
  type: ItemType;
  summary: string | null;
  description: string;
  category: string;
  subject: string | null; // Mata Kuliah
  lecturer: string | null; // Nama Dosen Pengampu / Penulis & Sumber Jurnal
  semester: string | null; // e.g. "Semester 4" / "Vol. 12, 2026"
  status: AssignmentStatus;
  grade: string | null; // e.g. "A" / "95"
  lecturerFeedback: string | null;
  repoUrl: string | null;
  demoUrl: string | null;
  fileUrl: string | null; // Google Drive / Dokumen (PDF, Word, PPT, dll)
  coverImage: string | null;
  techStack: string; // JSON array of string tags
  featured: boolean;
  createdAt: string | Date;
  updatedAt: string | Date;
}

export interface ProfileInfo {
  name: string;
  role: string;
  university: string;
  major: string;
  bio: string;
  avatarUrl?: string;
  email: string;
  github: string;
  linkedin: string;
}

export function estimateReadingTime(text: string): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 180));
}
