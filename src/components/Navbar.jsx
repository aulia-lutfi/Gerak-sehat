import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Home, BookOpen, BarChart3, Sparkles } from 'lucide-react';
import { useProgress } from '../hooks/useProgress';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { stats } = useProgress();
  const { pathname } = useLocation();

  // Tutup popup otomatis saat berpindah halaman
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Tutup popup saat tombol Escape ditekan
  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const navItems = [
    { to: '/', label: 'Beranda', icon: Home },
    { to: '/materi', label: 'Materi Belajar', icon: BookOpen },
    { to: '/progres', label: 'Progres Saya', icon: BarChart3 },
  ];

  const desktopLinkClass = ({ isActive }) =>
    `inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-semibold transition-all duration-200 ${
      isActive
        ? 'bg-green-600 text-white shadow-sm'
        : 'text-slate-600 hover:bg-green-50 hover:text-green-700'
    }`;

  const mobileLinkClass = ({ isActive }) =>
    `flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-all duration-200 ${
      isActive
        ? 'bg-green-600 text-white shadow-sm'
        : 'text-slate-700 hover:bg-green-50 hover:text-green-700'
    }`;

  return (
    <>
      {/* Backdrop transparan lembut saat popup mobile terbuka */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/20 backdrop-blur-[1px] md:hidden"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}

      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
        <div className="relative mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          {/* Identitas Logo Gerak Sehat + Universitas Abulyatama */}
          <Link
            to="/"
            className="flex min-w-0 items-center gap-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 sm:gap-3"
            onClick={() => setMobileOpen(false)}
          >
            <div className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-green-200 bg-white p-0.5 shadow-sm sm:h-11 sm:w-11 sm:p-1">
              <img
                src="/logo-abulyatama.png"
                alt="Logo Universitas Abulyatama"
                className="h-full w-full object-contain"
              />
            </div>
            <div className="min-w-0 leading-tight">
              <div className="flex items-center gap-1.5">
                <span className="truncate text-base font-extrabold tracking-tight text-slate-900 sm:text-lg">
                  Gerak <span className="text-green-600">Sehat</span>
                </span>
              </div>
              <p className="truncate text-[10px] font-semibold uppercase tracking-wider text-slate-500 sm:text-[11px]">
                Abulyatama Edukasi
              </p>
            </div>
          </Link>

          {/* Navigasi Desktop */}
          <nav className="hidden items-center gap-1.5 md:flex" aria-label="Navigasi Utama">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink key={item.to} to={item.to} end={item.to === '/'} className={desktopLinkClass}>
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </nav>

          {/* Indikator Progres Global + Tombol Menu Hamburger Mobile/Tablet */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <Link
              to="/progres"
              className="hidden items-center gap-3 rounded-xl border border-green-200 bg-green-50/70 px-3.5 py-2 transition-colors hover:bg-green-100/70 sm:flex"
              title="Lihat detail progres belajar kamu"
            >
              <div className="flex items-center gap-1.5 text-xs font-bold text-green-800">
                <Sparkles className="h-3.5 w-3.5 text-green-600" />
                <span>Progres: {stats.overallPercentage}%</span>
              </div>
              <div className="h-2 w-20 overflow-hidden rounded-full bg-green-200 lg:w-24">
                <div
                  className="h-full rounded-full bg-green-600 transition-all duration-500"
                  style={{ width: `${stats.overallPercentage}%` }}
                />
              </div>
            </Link>

            {/* Badge Progres Ringkas untuk HP */}
            <Link
              to="/progres"
              className="inline-flex items-center gap-1 rounded-lg bg-green-100 px-2.5 py-1.5 text-xs font-bold text-green-800 sm:hidden"
            >
              <span>{stats.overallPercentage}%</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white p-2 text-slate-700 transition hover:border-green-300 hover:bg-green-50/50 md:hidden"
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            >
              {mobileOpen ? <X className="h-5 w-5 text-green-700" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

          {/* Popup Menu Setengah/Sebelah Kanan ke Bawah untuk Mobile & Tablet */}
          {mobileOpen && (
            <div
              className="animate-popup-in absolute right-4 top-[calc(100%+0.5rem)] z-50 w-[72vw] min-w-[230px] max-w-[300px] rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl ring-1 ring-slate-900/5 sm:right-6 sm:w-72 md:hidden"
              role="dialog"
              aria-label="Menu Navigasi Mobile"
            >
              <div className="mb-2.5 flex items-center justify-between border-b border-slate-100 pb-2">
                <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                  Menu Navigasi
                </span>
                <span className="rounded-full bg-green-100 px-2 py-0.5 text-[11px] font-bold text-green-800">
                  Gerak Sehat
                </span>
              </div>

              <nav className="flex flex-col gap-1.5" aria-label="Navigasi Mobile">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.to === '/'}
                      onClick={() => setMobileOpen(false)}
                      className={mobileLinkClass}
                    >
                      <Icon className="h-4 w-4 shrink-0" />
                      <span>{item.label}</span>
                    </NavLink>
                  );
                })}
              </nav>

              <div className="mt-3.5 rounded-xl border border-green-100 bg-green-50/70 p-3">
                <div className="mb-1.5 flex items-center justify-between text-xs font-semibold text-green-900">
                  <span>Progres Belajar</span>
                  <span className="font-extrabold">{stats.overallPercentage}%</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-green-200">
                  <div
                    className="h-full rounded-full bg-green-600 transition-all duration-500"
                    style={{ width: `${stats.overallPercentage}%` }}
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </header>
    </>
  );
}
