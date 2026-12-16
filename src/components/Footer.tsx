import Link from 'next/link';
import { Mail, Heart } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { hafidzProfile } from '@/lib/profile';

export function Footer() {
  return (
    <footer className="w-full border-t border-[#143528] bg-[#040d0a] mt-auto py-12 text-[#86b5a0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="font-semibold text-[#a7f3d0]">{hafidzProfile.name}</p>
            <p className="text-sm text-[#648d7c] mt-1">
              Hubungi saya melalui email atau kunjungi profil GitHub dan LinkedIn saya untuk informasi lebih lanjut.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={hafidzProfile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-lg bg-[#081712] hover:bg-[#0e2a1f] text-[#7ea896] hover:text-[#6ee7b7] border border-[#163a2c] transition"
              aria-label="GitHub"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
            <a
              href={hafidzProfile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-lg bg-[#081712] hover:bg-[#0e2a1f] text-[#7ea896] hover:text-[#6ee7b7] border border-[#163a2c] transition"
              aria-label="LinkedIn"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${hafidzProfile.email}`}
              className="p-2.5 rounded-lg bg-[#081712] hover:bg-[#0e2a1f] text-[#7ea896] hover:text-[#6ee7b7] border border-[#163a2c] transition"
              aria-label="Email"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-[#102b20] flex flex-col sm:flex-row items-center justify-between text-xs text-[#547b6b] gap-4">
          <p>
            © {new Date().getFullYear()} Muhammad Hafidz. Hosted on Vercel & Powered by Neon PostgreSQL.
            <Link href="/login" className="text-[#6ee7b7]/70 hover:text-[#6ee7b7] transition ml-2">
              • Login Admin
            </Link>
          </p>
          <p className="flex items-center gap-1">
            Dibangun dengan <Heart className="w-3.5 h-3.5 text-[#10b981] fill-[#10b981] inline" /> Next.js & Tailwind
          </p>
        </div>
      </div>
    </footer>
  );
}
