import Link from 'next/link';
import { Mail, Heart } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { hafidzProfile } from '@/lib/profile';

export function Footer() {
  return (
    <footer className="w-full border-t border-[#1b3831] bg-[#091311] mt-auto py-12 text-[#8bb0a7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="font-semibold text-[#b5ddd4]">{hafidzProfile.name}</p>
            <p className="text-sm text-[#64887f] mt-1">
              Hubungi saya melalui email atau kunjungi profil GitHub dan LinkedIn saya untuk informasi lebih lanjut.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={hafidzProfile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-lg bg-[#0f1e1b] hover:bg-[#17302a] text-[#7ea39a] hover:text-[#84c2b5] border border-[#1f3f38] transition"
              aria-label="GitHub"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
            <a
              href={hafidzProfile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-lg bg-[#0f1e1b] hover:bg-[#17302a] text-[#7ea39a] hover:text-[#84c2b5] border border-[#1f3f38] transition"
              aria-label="LinkedIn"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${hafidzProfile.email}`}
              className="p-2.5 rounded-lg bg-[#0f1e1b] hover:bg-[#17302a] text-[#7ea39a] hover:text-[#84c2b5] border border-[#1f3f38] transition"
              aria-label="Email"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-[#19322c] flex flex-col sm:flex-row items-center justify-between text-xs text-[#56786f] gap-4">
          <p>
            Â© {new Date().getFullYear()} Muhammad Hafidz. Hosted on Vercel & Powered by Neon PostgreSQL.
            <Link href="/login" className="text-[#84c2b5]/70 hover:text-[#84c2b5] transition ml-2">
              â€¢ Login Admin
            </Link>
          </p>
          <p className="flex items-center gap-1">
            Dibangun dengan <Heart className="w-3.5 h-3.5 text-[#3e8e7e] fill-[#3e8e7e] inline" /> Next.js & Tailwind
          </p>
        </div>
      </div>
    </footer>
  );
}
