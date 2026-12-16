import Link from 'next/link';
import { hafidzProfile } from '@/lib/profile';
import {
  GraduationCap,
  FolderGit2,
  Mail,
  CheckCircle,
  Clock,
  BookOpenText,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

interface Props {
  stats: {
    totalTugas: number;
    totalPorto: number;
    totalBlog: number;
    siapDicek: number;
    selesai: number;
  };
}

export function HeroSection({ stats }: Props) {
  return (
    <section className="relative pt-6 pb-14 overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[300px] bg-gradient-to-tr from-[#3e8e7e]/25 via-[#3e8e7e]/15 to-[#275e52]/20 blur-[110px] rounded-full pointer-events-none -z-10" />

      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10">
        {/* Left Column: Bio & Intro */}
        <div className="max-w-2xl space-y-6">
          <div className="space-y-3">
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#dceee9] leading-tight">
              Hai, saya{' '}
              <span className="bg-gradient-to-r from-[#5ea898] via-[#84c2b5] to-[#3e8e7e] bg-clip-text text-transparent">
                {hafidzProfile.name}
              </span>
            </h1>
            <p className="text-lg font-medium text-[#a2c5bc]">
              {hafidzProfile.role} â€”{' '}
              <span className="text-[#5ea898] font-semibold">{hafidzProfile.major}</span>
            </p>
          </div>

          <p className="text-sm sm:text-base text-[#8bb0a7] leading-relaxed">
            {hafidzProfile.bio}
          </p>

          {/* Social and quick actions */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href="/?type=TUGAS#karya"
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-xs bg-[#3e8e7e] hover:bg-[#4aa391] text-[#edf7f5] border border-[#3e8e7e]/30 shadow-lg shadow-[#3e8e7e]/15 transition cursor-pointer"
            >
              <GraduationCap className="w-4 h-4" />
              <span>Periksa Tugas Kuliah</span>
            </Link>

            <Link
              href="/?type=PORTO#karya"
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-xs bg-[#10201d] hover:bg-[#17302a] text-[#b5ddd4] border border-[#254941] transition cursor-pointer"
            >
              <FolderGit2 className="w-4 h-4 text-[#5ea898]" />
              <span>Eksplor Portofolio</span>
            </Link>

            <Link
              href="/?type=BLOG#karya"
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-xs bg-[#10201d] hover:bg-[#17302a] text-[#b5ddd4] border border-[#254941] transition cursor-pointer"
            >
              <BookOpenText className="w-4 h-4 text-[#84c2b5]" />
              <span>Blog & Resume Jurnal</span>
            </Link>

            <div className="flex items-center gap-2 pl-1">
              <a
                href={hafidzProfile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-[#10201d] hover:bg-[#17302a] text-[#7ea39a] hover:text-[#84c2b5] border border-[#1f3f38] transition"
                title="GitHub Profile"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href={hafidzProfile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-[#10201d] hover:bg-[#17302a] text-[#7ea39a] hover:text-[#84c2b5] border border-[#1f3f38] transition"
                title="LinkedIn Profile"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${hafidzProfile.email}`}
                className="p-2.5 rounded-xl bg-[#10201d] hover:bg-[#17302a] text-[#7ea39a] hover:text-[#84c2b5] border border-[#1f3f38] transition"
                title="Kirim Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Highlight Stats Card for Dosen / Lecturers */}
        <div className="w-full lg:w-84 shrink-0 p-6 rounded-3xl bg-gradient-to-b from-[#122420]/95 to-[#0b1714]/95 border border-[#1f3f38] shadow-2xl shadow-black/40 backdrop-blur-md">
          <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#84c2b5] mb-4 pb-3 border-b border-[#1b3831]">
            <span>Ringkasan Akademik</span>
            <span className="w-2 h-2 rounded-full bg-[#3e8e7e]" />
          </div>

          <div className="grid grid-cols-2 gap-3.5">
            <div className="p-3.5 rounded-2xl bg-[#0c1916] border border-[#1b3831]">
              <div className="flex items-center justify-between text-[#88ada4] text-xs mb-1">
                <span>Tugas Kuliah</span>
                <GraduationCap className="w-3.5 h-3.5 text-[#5ea898]" />
              </div>
              <div className="text-2xl font-bold text-[#dceee9]">{stats.totalTugas}</div>
              <div className="text-[10px] text-[#64887f] mt-0.5">Tersubmit</div>
            </div>

            <div className="p-3.5 rounded-2xl bg-[#0c1916] border border-[#1b3831]">
              <div className="flex items-center justify-between text-[#88ada4] text-xs mb-1">
                <span>Portofolio</span>
                <FolderGit2 className="w-3.5 h-3.5 text-[#5ea898]" />
              </div>
              <div className="text-2xl font-bold text-[#dceee9]">{stats.totalPorto}</div>
              <div className="text-[10px] text-[#64887f] mt-0.5">Showcase</div>
            </div>

            <div className="p-3.5 rounded-2xl bg-[#142924]/80 border border-[#275047]">
              <div className="flex items-center justify-between text-[#84c2b5] text-xs mb-1">
                <span>Blog / Jurnal</span>
                <BookOpenText className="w-3.5 h-3.5 text-[#84c2b5]" />
              </div>
              <div className="text-2xl font-bold text-[#b5ddd4]">{stats.totalBlog}</div>
              <div className="text-[10px] text-[#84c2b5]/70 mt-0.5">Resume & Artikel</div>
            </div>

            <div className="p-3.5 rounded-2xl bg-[#3e8e7e]/15 border border-[#3e8e7e]/30">
              <div className="flex items-center justify-between text-[#5ea898] text-xs mb-1">
                <span>Siap Dicek</span>
                <Clock className="w-3.5 h-3.5 text-[#5ea898]" />
              </div>
              <div className="text-2xl font-bold text-[#5ea898]">{stats.siapDicek}</div>
              <div className="text-[10px] text-[#5ea898]/75 mt-0.5 flex items-center gap-1">
                <CheckCircle className="w-2.5 h-2.5" />
                <span>{stats.selesai} Selesai</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
