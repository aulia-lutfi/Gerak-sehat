import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Lock,
  PlayCircle,
  BookOpen,
  Timer,
  GraduationCap,
  BarChart3,
  Sparkles,
  ShieldCheck,
} from 'lucide-react';
import { LEARNING_CATEGORIES, PILLARS_SUMMARY, PASSING_SCORE } from '../data/learningData';
import { useProgress } from '../hooks/useProgress';

const PILLAR_ICONS = {
  kebugaran: HeartIcon,
  'latihan-10-menit': Timer,
  'materi-penjas': GraduationCap,
  progres: BarChart3,
};

function HeartIcon(props) {
  return <Sparkles {...props} />;
}

export default function HomePage() {
  const { stats, getCategoryStatus } = useProgress();

  // Tentukan target CTA utama berdasarkan progres pelajar saat ini
  const nextCategory =
    LEARNING_CATEGORIES.find((cat) => getCategoryStatus(cat.id) === 'in_progress') ||
    LEARNING_CATEGORIES[0];

  const getPillarStatusBadge = (pillar) => {
    if (pillar.type === 'progress') {
      return {
        label: stats.allCategoriesCompleted ? 'Semua Tuntas' : `${stats.overallPercentage}% Progres`,
        className: 'bg-emerald-100 text-emerald-800',
        to: '/progres',
        icon: BarChart3,
        isLocked: false,
      };
    }
    const status = getCategoryStatus(pillar.id);
    if (status === 'completed') {
      return {
        label: 'Selesai',
        className: 'bg-green-100 text-green-800',
        to: '/materi',
        icon: CheckCircle2,
        isLocked: false,
      };
    }
    if (status === 'in_progress') {
      return {
        label: 'Terbuka',
        className: 'bg-amber-100 text-amber-800',
        to: '/materi',
        icon: PlayCircle,
        isLocked: false,
      };
    }
    return {
      label: 'Terkunci',
      className: 'bg-slate-200/80 text-slate-600',
      to: null,
      icon: Lock,
      isLocked: true,
    };
  };

  return (
    <div className="space-y-14 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-green-100 bg-gradient-to-br from-green-50 via-white to-emerald-50/60">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-8 sm:px-6 sm:py-12 md:grid-cols-12 md:gap-10 lg:py-16">
          <div className="space-y-5 sm:space-y-6 md:col-span-6 lg:col-span-7">
            <div className="animate-float-smooth inline-flex items-center gap-2 rounded-full border border-green-200 bg-white px-3.5 py-1.5 text-xs font-bold text-green-700 shadow-sm">
              <img
                src="/logo-abulyatama.png"
                alt="Universitas Abulyatama"
                className="h-5 w-5 object-contain"
              />
              <span>Program Edukasi Pelajar • Abulyatama</span>
            </div>

            <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
              Tubuh Bugar, Pikiran Segar dengan{' '}
              <span className="text-green-600">Gerak Sehat</span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Platform belajar interaktif pola hidup sehat, panduan latihan praktis 10 menit, dan
              intisari Pendidikan Jasmani (Penjas) khusus pelajar  langsung belajar tanpa perlu
              login!
            </p>

            <div className="flex flex-col items-stretch gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center">
              <Link to="/materi" className="btn-primary w-full px-6 py-3.5 text-sm sm:w-auto sm:text-base">
                <span>Mulai Belajar Sekarang</span>
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link to="/progres" className="btn-secondary w-full px-5 py-3.5 text-sm sm:w-auto sm:text-base">
                <BarChart3 className="h-5 w-5 text-green-600" />
                <span>Progres Saya ({stats.overallPercentage}%)</span>
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs font-semibold text-slate-500 sm:text-sm">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-green-600" />
                Langsung akses tanpa registrasi
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-green-600" />
                Progres tersimpan otomatis di browser
              </span>
            </div>
          </div>

          {/* Kartu Ringkasan Progres Interaktif di Hero */}
          <div className="md:col-span-6 lg:col-span-5">
            <div className="card-hover rounded-3xl border border-green-200 bg-white p-5 shadow-soft sm:p-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-green-600">
                    Jalur Belajar Berurutan
                  </p>
                  <h2 className="mt-0.5 text-lg font-extrabold text-slate-900">
                    Status Perjalanan Kamu
                  </h2>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-green-100 text-base font-extrabold text-green-700">
                  {stats.overallPercentage}%
                </div>
              </div>

              <div className="mt-4 space-y-3">
                {LEARNING_CATEGORIES.map((cat) => {
                  const status = getCategoryStatus(cat.id);
                  const doneMats = cat.materials.length;
                  const isLocked = status === 'locked';

                  const rowContent = (
                    <>
                      <div className="flex items-center gap-3">
                        <span
                          className={`flex h-8 w-8 items-center justify-center rounded-lg text-xs font-extrabold ${
                            status === 'completed'
                              ? 'bg-green-600 text-white'
                              : status === 'in_progress'
                                ? 'bg-green-100 text-green-800'
                                : 'bg-slate-200 text-slate-500'
                          }`}
                        >
                          {cat.order}
                        </span>
                        <div>
                          <p
                            className={`text-sm font-bold ${
                              isLocked ? 'text-slate-500' : 'text-slate-900'
                            }`}
                          >
                            {cat.title}
                          </p>
                          <p className="text-xs text-slate-500">
                            {doneMats} materi • {doneMats * 5} soal kuis
                          </p>
                        </div>
                      </div>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                          status === 'completed'
                            ? 'bg-green-100 text-green-800'
                            : status === 'in_progress'
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-slate-200 text-slate-600'
                        }`}
                      >
                        {isLocked && <Lock className="h-3 w-3" />}
                        {status === 'completed'
                          ? 'Selesai'
                          : status === 'in_progress'
                            ? 'Aktif'
                            : 'Terkunci'}
                      </span>
                    </>
                  );

                  if (isLocked) {
                    return (
                      <div
                        key={cat.id}
                        aria-disabled="true"
                        className="flex cursor-not-allowed select-none items-center justify-between rounded-xl border border-slate-200 bg-slate-50/80 p-3 opacity-75"
                      >
                        {rowContent}
                      </div>
                    );
                  }

                  return (
                    <Link
                      key={cat.id}
                      to={`/materi/${cat.id}/${cat.materials[0].id}`}
                      className={`flex items-center justify-between rounded-xl border p-3 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm ${
                        status === 'completed'
                          ? 'border-green-200 bg-green-50/70 hover:border-green-300'
                          : 'border-emerald-300 bg-white hover:border-green-400'
                      }`}
                    >
                      {rowContent}
                    </Link>
                  );
                })}
              </div>

              <Link
                to={`/materi/${nextCategory.id}/${nextCategory.materials[0].id}`}
                className="btn-primary mt-5 w-full"
              >
                <BookOpen className="h-4 w-4" />
                <span>
                  {stats.overallPercentage > 0
                    ? `Lanjutkan: ${nextCategory.title}`
                    : `Mulai Tahap 1: ${nextCategory.title}`}
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Ringkasan 4 Pilar Belajar */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-green-600">
              Kurikulum Terstruktur
            </span>
            <h2 className="mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl">
              4 Pilar Utama Gerak Sehat
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-600">
            Pelajari tiga kategori materi secara bertahap dan pantau pencapaianmu di pilar Progres.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS_SUMMARY.map((pillar) => {
            const Icon = PILLAR_ICONS[pillar.id] || BookOpen;
            const badge = getPillarStatusBadge(pillar);
            const BadgeIcon = badge.icon;

            if (badge.isLocked) {
              return (
                <div
                  key={pillar.id}
                  aria-disabled="true"
                  className="flex cursor-not-allowed select-none flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/90 p-5 opacity-75"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-200 text-slate-500">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold ${badge.className}`}
                      >
                        <BadgeIcon className="h-3.5 w-3.5" />
                        {badge.label}
                      </span>
                    </div>

                    <p className="mt-4 text-xs font-bold uppercase tracking-wider text-slate-400">
                      {pillar.badge}
                    </p>
                    <h3 className="mt-1 text-lg font-extrabold text-slate-600">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-500">
                      {pillar.description}
                    </p>
                  </div>

                  <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400">
                    <Lock className="h-3.5 w-3.5 shrink-0" />
                    <span>Selesaikan tahap sebelumnya</span>
                  </div>
                </div>
              );
            }

            return (
              <Link
                key={pillar.id}
                to={badge.to}
                className="group card-surface flex flex-col justify-between p-5"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-100 text-green-700 transition-all duration-300 group-hover:scale-110 group-hover:bg-green-600 group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold ${badge.className}`}
                    >
                      <BadgeIcon className="h-3.5 w-3.5" />
                      {badge.label}
                    </span>
                  </div>

                  <p className="mt-4 text-xs font-bold uppercase tracking-wider text-slate-400">
                    {pillar.badge}
                  </p>
                  <h3 className="mt-1 text-lg font-extrabold text-slate-900 group-hover:text-green-700">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {pillar.description}
                  </p>
                </div>

                <div className="mt-5 inline-flex items-center gap-1 text-xs font-bold text-green-700">
                  <span>{pillar.type === 'progress' ? 'Buka Halaman Progres' : 'Lihat Daftar Materi'}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Cara Kerja Sistem Sequential */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="rounded-3xl border border-green-200 bg-white p-6 shadow-card sm:p-8">
          <h2 className="text-xl font-extrabold text-slate-900 sm:text-2xl">
            Alur Belajar Mudah &amp; Terarah
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            <div className="group rounded-2xl border border-slate-100 bg-slate-50 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-green-200 hover:bg-green-50/50 hover:shadow-soft">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-green-600 text-sm font-extrabold text-white transition-transform duration-300 group-hover:scale-110">
                1
              </span>
              <h3 className="mt-3 text-base font-bold text-slate-900">Baca Intisari &amp; Praktik</h3>
              <p className="mt-1.5 text-sm text-slate-600">
                Materi disajikan ringkas dengan ilustrasi, contoh nyata, dan Timer 10 Menit untuk
                gerakan olahraga praktis.
              </p>
            </div>

            <div className="group rounded-2xl border border-slate-100 bg-slate-50 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-green-200 hover:bg-green-50/50 hover:shadow-soft">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-green-600 text-sm font-extrabold text-white transition-transform duration-300 group-hover:scale-110">
                2
              </span>
              <h3 className="mt-3 text-base font-bold text-slate-900">
                Lulus Kuis (KKM {PASSING_SCORE})
              </h3>
              <p className="mt-1.5 text-sm text-slate-600">
                Setelah 1 kategori selesai, kerjakan kuis pilihan ganda tanpa batas waktu. Bisa
                diulang sepuasnya hingga skor ≥ {PASSING_SCORE}.
              </p>
            </div>

            <div className="group rounded-2xl border border-slate-100 bg-slate-50 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-green-200 hover:bg-green-50/50 hover:shadow-soft">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-green-600 text-sm font-extrabold text-white transition-transform duration-300 group-hover:scale-110">
                3
              </span>
              <h3 className="mt-3 text-base font-bold text-slate-900">
                Buka Kategori Berikutnya
              </h3>
              <p className="mt-1.5 text-sm text-slate-600">
                Kategori baru terbuka otomatis begitu kamu lulus kuis. Seluruh riwayat skor dicatat
                di halaman Progres.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
