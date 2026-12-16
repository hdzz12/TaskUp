'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Shield, Lock, Eye, EyeOff, ArrowLeft, KeyRound } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Password salah. Coba lagi.');
        setLoading(false);
        return;
      }

      router.push('/admin');
      router.refresh();
    } catch {
      setError('Terjadi kendala koneksi saat menghubungi server.');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center px-4 bg-[var(--background)] text-[#d5ebe6] relative">
      {/* Background glow */}
      <div className="absolute w-[360px] h-[360px] bg-[#3e8e7e]/15 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="w-full max-w-md">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-medium text-[#8bb0a7] hover:text-[#dceee9] mb-6 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Halaman Publik</span>
        </Link>

        <div className="p-8 rounded-3xl bg-[#0f1e1b]/90 border border-[#1f3f38] shadow-2xl shadow-black/40 backdrop-blur-xl">
          <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-[#3e8e7e]/25 text-[#5ea898] border border-[#3e8e7e]/30 mx-auto mb-4">
            <Shield className="w-6 h-6" />
          </div>

          <h1 className="text-xl font-bold text-center text-[#dceee9]">Login Admin</h1>
          <p className="text-xs text-center text-[#7ea39a] mt-1">
            Kelola Tugas Kuliah, Portofolio, & Blog Resume Jurnal
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {error && (
              <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/25 text-rose-300 text-xs font-medium">
                {error}
              </div>
            )}

            <div>
              <label className="block text-xs font-medium text-[#b5ddd4] mb-1.5">
                Password Admin
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#54766d]" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan kata sandi..."
                  required
                  className="w-full pl-10 pr-10 py-2.5 text-sm rounded-xl bg-[#091311] border border-[#1f3f38] text-[#dceee9] placeholder-[#4b6b63] focus:outline-none focus:border-[#3e8e7e] focus:ring-1 focus:ring-[#3e8e7e]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#64887f] hover:text-[#b5ddd4] cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 rounded-xl font-semibold text-xs bg-[#3e8e7e] hover:bg-[#4aa391] text-[#edf7f5] border border-[#3e8e7e]/30 shadow-lg shadow-[#3e8e7e]/20 transition disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
            >
              {loading ? (
                <span>Memproses...</span>
              ) : (
                <>
                  <KeyRound className="w-4 h-4" />
                  <span>Masuk ke Dashboard Admin</span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
