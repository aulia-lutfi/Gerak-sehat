import React from 'react';
import { Link } from 'react-router-dom';
import { HeartPulse } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-8 sm:flex-row sm:items-center sm:px-6">
        <div className="flex items-center gap-3">
          <img
            src="/logo-abulyatama.png"
            alt="Logo Universitas Abulyatama"
            className="h-11 w-11 shrink-0 rounded-xl border border-green-200 bg-white p-0.5 object-contain"
          />
          <div>
            <div className="flex flex-wrap items-center gap-1.5 font-bold text-slate-900">
              <span>Gerak Sehat</span>
              <span className="text-xs font-semibold text-green-600">• Universitas Abulyatama</span>
            </div>
            <p className="mt-0.5 text-xs text-slate-500">
              Media edukasi interaktif kebugaran &amp; pola hidup sehat pelajar Indonesia.
            </p>
          </div>
        </div>

        <nav className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium text-slate-600">
          <Link to="/" className="transition hover:text-green-600">
            Beranda
          </Link>
          <Link to="/materi" className="transition hover:text-green-600">
            Materi Belajar
          </Link>
          <Link to="/progres" className="transition hover:text-green-600">
            Progres Saya
          </Link>
        </nav>
      </div>

      <div className="border-t border-slate-100 bg-slate-50/70">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-3.5 text-center text-xs text-slate-500 sm:flex-row sm:px-6 sm:text-left">
          <span>
            © {new Date().getFullYear()} Gerak Sehat — Universitas Abulyatama · Maulizar Syauqi (24110110)
          </span>
          <span className="inline-flex items-center gap-1 font-medium text-green-700">
            <HeartPulse className="h-3.5 w-3.5 shrink-0" />
            Tubuh Bugar, Prestasi Belajar Lancar
          </span>
        </div>
      </div>
    </footer>
  );
}
