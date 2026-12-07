import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, X, BarChart3, ArrowRight, CheckCircle2, Layers } from 'lucide-react';
import { LEARNING_CATEGORIES } from '../data/learningData';
import CategoryCard from '../components/CategoryCard';
import { useProgress } from '../hooks/useProgress';

export default function CatalogPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const { stats } = useProgress();

  const filteredCategories = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return LEARNING_CATEGORIES;

    return LEARNING_CATEGORIES.filter((cat) => {
      const catMatch =
        cat.title.toLowerCase().includes(q) ||
        cat.subtitle.toLowerCase().includes(q) ||
        cat.description.toLowerCase().includes(q);
      const matMatch = cat.materials.some(
        (m) =>
          m.title.toLowerCase().includes(q) ||
          m.summary.toLowerCase().includes(q)
      );
      return catMatch || matMatch;
    });
  }, [searchQuery]);

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 sm:py-10">
      {/* Header Halaman Daftar Materi */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-green-200 bg-gradient-to-r from-green-50 via-white to-emerald-50/70 p-6 sm:flex-row sm:items-center">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-green-700">
            <Layers className="h-4 w-4" />
            <span>Kurikulum Kesehatan &amp; Kebugaran</span>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
            Daftar Materi Pembelajaran
          </h1>
          <p className="text-sm text-slate-600">
            Pelajari setiap kategori secara berurutan. Selesaikan materi dan lulus kuisnya untuk
            membuka tahap selanjutnya.
          </p>
        </div>

        <div className="shrink-0 rounded-2xl border border-green-200 bg-white px-5 py-3.5 text-center shadow-sm">
          <p className="text-xs font-bold uppercase text-slate-500">Progres Global</p>
          <p className="mt-0.5 text-2xl font-extrabold text-green-600">
            {stats.overallPercentage}%
          </p>
          <p className="text-xs text-slate-500">
            {stats.completedMaterialsCount}/{stats.totalMaterialsCount} materi •{' '}
            {stats.passedQuizzesCount}/{stats.totalQuizzesCount} kuis
          </p>
        </div>
      </div>

      {/* Kolom Pencarian Materi Instan */}
      <div className="relative">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Cari materi atau topik (contoh: FITT, squat, gizi, cedera, pemanasan)..."
          className="w-full rounded-2xl border border-slate-200 bg-white py-3.5 pl-12 pr-12 text-sm font-medium text-slate-800 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-green-500 focus:ring-4 focus:ring-green-500/10"
          aria-label="Cari materi belajar"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            aria-label="Hapus kata kunci pencarian"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Daftar Kategori Pembelajaran Berurutan */}
      {filteredCategories.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <p className="text-base font-bold text-slate-800">
            Materi dengan kata kunci &ldquo;{searchQuery}&rdquo; tidak ditemukan.
          </p>
          <p className="mt-1 text-sm text-slate-500">
            Coba kata kunci lain seperti Kebugaran, Nutrisi, Squat, FITT, atau RICE.
          </p>
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            className="btn-secondary mt-4"
          >
            Tampilkan Semua Materi
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {filteredCategories.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
              searchQuery={searchQuery}
            />
          ))}
        </div>
      )}

      {/* Kategori 4: Pilar Progres & Evaluasi */}
      {!searchQuery && (
        <article className="card-hover rounded-2xl border border-green-200 bg-gradient-to-r from-white to-green-50/70 p-6 shadow-sm">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center rounded-lg bg-emerald-700 px-2.5 py-1 text-xs font-bold text-white">
                  Kategori 4
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-800">
                  {stats.allCategoriesCompleted ? (
                    <>
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Semua Tahap Lulus
                    </>
                  ) : (
                    <>
                      <BarChart3 className="h-3.5 w-3.5" />
                      Pantau Kapan Saja
                    </>
                  )}
                </span>
              </div>
              <h2 className="text-xl font-extrabold text-slate-900">
                Progres &amp; Riwayat Nilai Kuis
              </h2>
              <p className="text-sm text-slate-600">
                Lihat grafik pencapaian belajar per kategori, daftar materi yang sudah tuntas, dan
                tabel riwayat skor kuis yang tersimpan di perangkatmu.
              </p>
            </div>

            <Link to="/progres" className="btn-primary shrink-0">
              <BarChart3 className="h-4 w-4" />
              <span>Buka Halaman Progres</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </article>
      )}
    </div>
  );
}
