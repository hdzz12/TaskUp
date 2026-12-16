import React from 'react';
import { AssignmentStatus } from '@/lib/types';
import { CheckCircle2, AlertCircle, Clock, FileEdit } from 'lucide-react';

interface Props {
  status: AssignmentStatus;
  size?: 'sm' | 'md';
}

export function StatusBadge({ status, size = 'sm' }: Props) {
  const sizeClasses = size === 'sm' ? 'px-2.5 py-0.5 text-xs' : 'px-3 py-1 text-sm';

  switch (status) {
    case 'SIAP_DICEK':
      return (
        <span
          className={`inline-flex items-center gap-1.5 rounded-full font-medium bg-[#10b981]/15 text-[#6ee7b7] border border-[#10b981]/30 ${sizeClasses}`}
        >
          <Clock className="w-3.5 h-3.5" />
          Siap Dicek Dosen
        </span>
      );
    case 'REVISI':
      return (
        <span
          className={`inline-flex items-center gap-1.5 rounded-full font-medium bg-amber-500/10 text-amber-300 border border-amber-500/25 ${sizeClasses}`}
        >
          <AlertCircle className="w-3.5 h-3.5" />
          Perlu Revisi
        </span>
      );
    case 'SELESAI':
      return (
        <span
          className={`inline-flex items-center gap-1.5 rounded-full font-medium bg-[#0d7a55]/25 text-[#a7f3d0] border border-[#10b981]/35 ${sizeClasses}`}
        >
          <CheckCircle2 className="w-3.5 h-3.5 text-[#34d399]" />
          Selesai / Terbit
        </span>
      );
    case 'DRAFT':
    default:
      return (
        <span
          className={`inline-flex items-center gap-1.5 rounded-full font-medium bg-[#0b2219] text-[#7ea896] border border-[#1a4736] ${sizeClasses}`}
        >
          <FileEdit className="w-3.5 h-3.5" />
          Draft Pengerjaan
        </span>
      );
  }
}
