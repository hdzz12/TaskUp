'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { LogOut } from 'lucide-react';

export function LogoutButton() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleLogout = async () => {
    setLoading(true);
    try {
      await fetch('/api/admin/logout', { method: 'POST' });
      router.push('/');
      router.refresh();
    } catch {
      alert('Gagal logout.');
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleLogout}
      disabled={loading}
      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-[#8bb0a7] hover:text-[#dceee9] bg-[#0f1e1b] hover:bg-[#17302a] border border-[#1f3f38] transition disabled:opacity-50 cursor-pointer"
    >
      <LogOut className="w-3.5 h-3.5" />
      <span>{loading ? 'Keluar...' : 'Keluar'}</span>
    </button>
  );
}
