'use client';

import { useState, useEffect } from 'react';
import {
  FileText,
  ExternalLink,
  Download,
  Maximize2,
  Minimize2,
  ChevronDown,
  ChevronUp,
  Image as ImageIcon,
  FileSpreadsheet,
  Presentation,
  FileCode2,
  RefreshCw,
} from 'lucide-react';

interface Props {
  fileUrl: string;
  title?: string;
}

type DocKind = 'pdf' | 'drive' | 'office' | 'image' | 'text' | 'unknown';

function detectDocKind(url: string): { kind: DocKind; ext: string; label: string } {
  const cleanUrl = url.split('?')[0].split('#')[0].toLowerCase();
  const extMatch = cleanUrl.match(/\.([a-z0-9]+)$/);
  const ext = extMatch ? `.${extMatch[1]}` : '';

  if (url.includes('drive.google.com') || url.includes('docs.google.com')) {
    return { kind: 'drive', ext: 'drive', label: 'Google Drive / Docs' };
  }
  if (ext === '.pdf') {
    return { kind: 'pdf', ext, label: 'Dokumen PDF' };
  }
  if (['.doc', '.docx'].includes(ext)) {
    return { kind: 'office', ext, label: `Microsoft Word (${ext.toUpperCase()})` };
  }
  if (['.ppt', '.pptx'].includes(ext)) {
    return { kind: 'office', ext, label: `PowerPoint (${ext.toUpperCase()})` };
  }
  if (['.xls', '.xlsx'].includes(ext)) {
    return { kind: 'office', ext, label: `Excel (${ext.toUpperCase()})` };
  }
  if (['.png', '.jpg', '.jpeg', '.webp', '.gif'].includes(ext)) {
    return { kind: 'image', ext, label: `Gambar (${ext.toUpperCase()})` };
  }
  if (['.txt', '.md'].includes(ext)) {
    return { kind: 'text', ext, label: ext === '.md' ? 'Markdown (.md)' : 'Teks (.txt)' };
  }
  return { kind: 'unknown', ext: ext || 'file', label: 'Lampiran Dokumen' };
}

function getDrivePreviewUrl(url: string): string {
  const fileMatch = url.match(/\/(?:file|document|presentation|spreadsheets)\/d\/([a-zA-Z0-9_-]+)/);
  if (fileMatch && fileMatch[1]) {
    if (url.includes('/document/')) return `https://docs.google.com/document/d/${fileMatch[1]}/preview`;
    if (url.includes('/presentation/')) return `https://docs.google.com/presentation/d/${fileMatch[1]}/preview`;
    if (url.includes('/spreadsheets/')) return `https://docs.google.com/spreadsheets/d/${fileMatch[1]}/preview`;
    return `https://drive.google.com/file/d/${fileMatch[1]}/preview`;
  }
  const idMatch = url.match(/id=([a-zA-Z0-9_-]+)/);
  if (idMatch && idMatch[1]) {
    return `https://drive.google.com/file/d/${idMatch[1]}/preview`;
  }
  return url;
}

export function DocumentViewer({ fileUrl, title = 'Dokumen Lampiran' }: Props) {
  const [isOpen, setIsOpen] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [officeEngine, setOfficeEngine] = useState<'google' | 'microsoft'>('google');
  const [textResult, setTextResult] = useState<{ url: string; content: string | null } | null>(null);

  const { kind, ext, label } = detectDocKind(fileUrl);
  const isPublicHttp = fileUrl.startsWith('http://') || fileUrl.startsWith('https://');
  const loadingText = kind === 'text' && isOpen && textResult?.url !== fileUrl;
  const textContent = textResult?.url === fileUrl ? textResult.content : null;

  useEffect(() => {
    if (kind !== 'text' || !isOpen) return;
    let active = true;
    fetch(fileUrl)
      .then((r) => (r.ok ? r.text() : Promise.reject(new Error('Failed'))))
      .then((txt) => {
        if (active) setTextResult({ url: fileUrl, content: txt });
      })
      .catch(() => {
        if (active) setTextResult({ url: fileUrl, content: null });
      });
    return () => {
      active = false;
    };
  }, [fileUrl, kind, isOpen]);

  const getEmbedUrl = (): string => {
    if (kind === 'drive') return getDrivePreviewUrl(fileUrl);
    if (kind === 'pdf') return `${fileUrl}#view=FitH&toolbar=1`;
    if (kind === 'office' && isPublicHttp) {
      if (officeEngine === 'microsoft') {
        return `https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(fileUrl)}`;
      }
      return `https://docs.google.com/gview?url=${encodeURIComponent(fileUrl)}&embedded=true`;
    }
    return fileUrl;
  };

  const renderDocIcon = () => {
    if (kind === 'image') return <ImageIcon className="w-4 h-4" />;
    if (['.xls', '.xlsx'].includes(ext)) return <FileSpreadsheet className="w-4 h-4" />;
    if (['.ppt', '.pptx'].includes(ext)) return <Presentation className="w-4 h-4" />;
    if (kind === 'text') return <FileCode2 className="w-4 h-4" />;
    return <FileText className="w-4 h-4" />;
  };

  const embedUrl = getEmbedUrl();

  return (
    <div
      className={`rounded-2xl border border-[#1f3f38] bg-[#0f1e1b]/80 overflow-hidden shadow-xl shadow-black/30 transition-all duration-300 ${
        isFullscreen
          ? 'fixed inset-0 z-50 rounded-none bg-[#091311] p-4 flex flex-col'
          : 'my-6'
      }`}
    >
      {/* Header & Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-4 bg-[#0c1916] border-b border-[#1f3f38]">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-[#3e8e7e]/10 text-[#84c2b5] border border-[#3e8e7e]/25">
            {renderDocIcon()}
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-[#b5ddd4] uppercase tracking-wider">
                Document Reader & Viewer
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#152c27] text-[#84c2b5] border border-[#275047] font-medium">
                {label}
              </span>
            </div>
            <p className="text-[11px] text-[#7ea39a] truncate max-w-xs sm:max-w-md mt-0.5">
              {title}
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-1.5">
          {kind === 'office' && isPublicHttp && (
            <button
              type="button"
              onClick={() =>
                setOfficeEngine((prev) => (prev === 'google' ? 'microsoft' : 'google'))
              }
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-medium text-[#86efac] hover:text-[#dceee9] bg-[#152c27] hover:bg-[#1c3e36] border border-[#275047] transition cursor-pointer"
              title="Ganti engine preview dokumen Office"
            >
              <RefreshCw className="w-3 h-3" />
              <span>{officeEngine === 'google' ? 'Mode: Google Docs' : 'Mode: MS Office'}</span>
            </button>
          )}

          <a
            href={fileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-[#bad8d1] hover:text-[#edf7f5] bg-[#122420] hover:bg-[#1a362f] border border-[#1f3f38] transition cursor-pointer"
            title="Buka dokumen di tab baru"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Tab Baru</span>
          </a>

          <a
            href={fileUrl}
            download
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-[#edf7f5] bg-[#3e8e7e] hover:bg-[#4aa391] border border-[#3e8e7e]/30 shadow-sm shadow-[#3e8e7e]/15 transition cursor-pointer"
            title="Unduh Berkas Dokumen"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Unduh</span>
          </a>

          <button
            type="button"
            onClick={() => setIsFullscreen(!isFullscreen)}
            className="p-1.5 rounded-lg text-[#88ada4] hover:text-[#edf7f5] bg-[#122420] hover:bg-[#1a362f] border border-[#1f3f38] transition cursor-pointer"
            title={isFullscreen ? 'Keluar Layar Penuh' : 'Layar Penuh'}
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>

          {!isFullscreen && (
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="p-1.5 rounded-lg text-[#88ada4] hover:text-[#edf7f5] bg-[#122420] hover:bg-[#1a362f] border border-[#1f3f38] transition cursor-pointer"
              title={isOpen ? 'Sembunyikan Reader' : 'Buka Reader'}
            >
              {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
          )}
        </div>
      </div>

      {/* Viewer Content Area */}
      {isOpen && (
        <div
          className={`relative bg-[#091311] ${
            isFullscreen ? 'flex-1 w-full h-full min-h-0' : 'w-full min-h-[420px]'
          }`}
        >
          {kind === 'image' ? (
            <div className="w-full h-full flex items-center justify-center p-4 sm:p-6 bg-[#0b1714]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={fileUrl}
                alt={title}
                className="max-h-[680px] w-auto max-w-full rounded-xl border border-[#1f3f38] shadow-lg object-contain"
              />
            </div>
          ) : kind === 'text' ? (
            <div className="p-5 sm:p-6 max-h-[640px] overflow-y-auto bg-[#0b1714]">
              {loadingText ? (
                <p className="text-xs text-[#84c2b5]">Memuat isi dokumen teks...</p>
              ) : textContent !== null ? (
                <pre className="whitespace-pre-wrap break-words font-mono text-xs sm:text-sm text-[#c7e2dc] leading-relaxed">
                  {textContent}
                </pre>
              ) : (
                <iframe
                  src={embedUrl}
                  className="w-full h-[560px] border-0 bg-[#0f1e1b] rounded-xl"
                  title={title}
                />
              )}
            </div>
          ) : kind === 'office' && !isPublicHttp ? (
            <div className="flex flex-col items-center justify-center text-center p-10 min-h-[340px] space-y-4">
              <div className="p-4 rounded-2xl bg-[#152c27] border border-[#275047] text-[#84c2b5]">
                {renderDocIcon()}
              </div>
              <div className="max-w-md space-y-2">
                <h4 className="text-sm font-bold text-[#dceee9]">
                  Pratinjau Dokumen Office Lokal ({ext.toUpperCase()})
                </h4>
                <p className="text-xs text-[#88ada4] leading-relaxed">
                  File Word/PPT/Excel yang tersimpan di localhost membutuhkan URL publik (seperti Vercel Blob / Google Drive) untuk dirender di viewer online. Saat di-deploy ke Vercel, viewer otomatis aktif.
                </p>
              </div>
              <a
                href={fileUrl}
                download
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold bg-[#3e8e7e] hover:bg-[#4aa391] text-[#edf7f5] border border-[#3e8e7e]/30 transition"
              >
                <Download className="w-4 h-4" />
                <span>Unduh & Buka Dokumen ({ext.toUpperCase()})</span>
              </a>
            </div>
          ) : (
            <div className={isFullscreen ? 'w-full h-full' : 'w-full h-[600px] sm:h-[700px]'}>
              <iframe
                src={embedUrl}
                className="w-full h-full border-0 bg-[#0f1e1b]"
                title={title}
                loading="lazy"
                allow="autoplay"
              />

              {/* Bottom Fallback bar */}
              <div className="absolute bottom-2 right-4 px-3 py-1 rounded-lg bg-[#0c1916]/95 border border-[#1f3f38] text-[11px] text-[#88ada4] backdrop-blur-sm flex items-center gap-2">
                <span>Tidak tampil?</span>
                <a
                  href={fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#5ea898] hover:text-[#84c2b5] underline font-medium"
                >
                  Buka berkas langsung di sini
                </a>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
