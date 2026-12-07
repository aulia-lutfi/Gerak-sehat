import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BarChart3,
  CheckCircle2,
  Award,
  BookOpen,
  RotateCcw,
  Trophy,
  AlertTriangle,
  ArrowRight,
  Clock,
} from 'lucide-react';
import { LEARNING_CATEGORIES, PASSING_SCORE } from '../data/learningData';
import { useProgress } from '../hooks/useProgress';

function formatDateTime(iso) {
  try {
    return new Intl.DateTimeFormat('id-ID', {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export default function ProgressPage() {
  const {
    progress,
    stats,
    isMaterialCompleted,
    isCategoryPassed,
    getBestScore,
    resetProgress,
  } = useProgress();

  const [confirmReset, setConfirmReset] = useState(false);

  const avgScore =
    progress.quizHistory.length > 0
      ? Math.round(
          progress.quizHistory.reduce((acc, q) => acc + q.score, 0) / progress.quizHistory.length
        )
      : null;

  const handleConfirmReset = () => {
    resetProgress();
    setConfirmReset(false);
  };

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 sm:py-10">
      {/* Header Halaman Progres */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-green-200 bg-gradient-to-r from-green-50 via-white to-emerald-50/80 p-6 sm:flex-row sm:items-center">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-green-700">
            <BarChart3 className="h-4 w-4" />
            <span>Kategori 4 • Rangkuman Pencapaian</span>
          </div>
          <h1 className="mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl">
            Progres Belajar &amp; Riwayat Kuis
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Data progres dan nilai kuis tersimpan otomatis di perangkatmu (localStorage).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link to="/materi" className="btn-primary py-2.5">
            <BookOpen className="h-4 w-4" />
            <span>Lanjut Belajar</span>
          </Link>
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="btn-secondary border-rose-200 py-2.5 text-rose-700 hover:border-rose-300 hover:bg-rose-50 hover:text-rose-800"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Reset Progres</span>
          </button>
        </div>
      </div>

      {/* Konfirmasi Reset Progres */}
      {confirmReset && (
        <div className="rounded-2xl border-2 border-rose-300 bg-rose-50 p-5">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <AlertTriangle className="mt-0.5 h-6 w-6 shrink-0 text-rose-600" />
              <div>
                <h2 className="text-base font-extrabold text-rose-950">
                  Yakin ingin mereset seluruh progres belajar?
                </h2>
                <p className="mt-0.5 text-sm text-rose-800">
                  Semua status materi selesai, kategori terbuka, dan riwayat nilai kuis di
                  browser ini akan dihapus dan dimulai ulang dari Kategori 1.
                </p>
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="btn-secondary py-2 text-xs sm:text-sm"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleConfirmReset}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-rose-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-rose-700 sm:text-sm"
              >
                Ya, Reset Sekarang
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Kartu Statistik Utama */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="card-surface p-5">
          <p className="text-xs font-bold uppercase text-slate-400">Progres Global</p>
          <p className="mt-2 text-3xl font-extrabold text-green-600">{stats.overallPercentage}%</p>
          <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-green-600 transition-all duration-500"
              style={{ width: `${stats.overallPercentage}%` }}
            />
          </div>
        </div>

        <div className="card-surface p-5">
          <p className="text-xs font-bold uppercase text-slate-400">Materi Dituntaskan</p>
          <p className="mt-2 text-3xl font-extrabold text-slate-900">
            {stats.completedMaterialsCount}{' '}
            <span className="text-base font-semibold text-slate-400">
              / {stats.totalMaterialsCount}
            </span>
          </p>
          <p className="mt-2 text-xs text-slate-500">Total materi kurikulum Penjas &amp; kebugaran</p>
        </div>

        <div className="card-surface p-5">
          <p className="text-xs font-bold uppercase text-slate-400">Kuis Kategori Lulus</p>
          <p className="mt-2 text-3xl font-extrabold text-slate-900">
            {stats.passedQuizzesCount}{' '}
            <span className="text-base font-semibold text-slate-400">
              / {stats.totalQuizzesCount}
            </span>
          </p>
          <p className="mt-2 text-xs text-slate-500">Syarat minimal KKM skor {PASSING_SCORE}</p>
        </div>

        <div className="card-surface p-5">
          <p className="text-xs font-bold uppercase text-slate-400">Rata-Rata Skor Kuis</p>
          <p className="mt-2 text-3xl font-extrabold text-slate-900">
            {avgScore !== null ? avgScore : '—'}
          </p>
          <p className="mt-2 text-xs text-slate-500">
            Dari {progress.quizHistory.length} percobaan kuis
          </p>
        </div>
      </div>

      {/* Grafik / Bar Kemajuan Tiap Kategori */}
      <section className="card-surface p-6">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-lg font-extrabold text-slate-900">
            Grafik Kemajuan Per Kategori
          </h2>
          <span className="text-xs font-semibold text-slate-500">KKM Kuis: {PASSING_SCORE}</span>
        </div>

        <div className="mt-5 space-y-5">
          {LEARNING_CATEGORIES.map((cat) => {
            const doneCount = cat.materials.filter((m) => isMaterialCompleted(m.id)).length;
            const totalCount = cat.materials.length;
            const passed = isCategoryPassed(cat.id);
            const bestScore = getBestScore(cat.id);
            const totalSteps = totalCount + 1; // materi + 1 kuis
            const completedSteps = doneCount + (passed ? 1 : 0);
            const catPct = Math.round((completedSteps / totalSteps) * 100);

            return (
              <div
                key={cat.id}
                className="space-y-2 rounded-2xl border border-slate-100 bg-slate-50/70 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-green-200 hover:bg-white hover:shadow-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-green-600 text-xs font-extrabold text-white">
                      {cat.order}
                    </span>
                    <h3 className="text-sm font-extrabold text-slate-900 sm:text-base">
                      {cat.title}
                    </h3>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-xs font-bold">
                    <span className="text-slate-600">
                      Materi: {doneCount}/{totalCount}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 ${
                        passed
                          ? 'bg-green-100 text-green-800'
                          : bestScore !== null
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-slate-200 text-slate-600'
                      }`}
                    >
                      {passed
                        ? `Kuis Lulus (${bestScore})`
                        : bestScore !== null
                          ? `Skor Terbaik: ${bestScore}`
                          : 'Kuis Belum Dikerjakan'}
                    </span>
                    <span className="text-green-700">{catPct}%</span>
                  </div>
                </div>

                <div className="h-3 w-full overflow-hidden rounded-full bg-slate-200">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      catPct === 100 ? 'bg-green-600' : 'bg-emerald-500'
                    }`}
                    style={{ width: `${catPct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Daftar Materi yang Sudah Dituntaskan */}
      <section className="card-surface p-6">
        <h2 className="text-lg font-extrabold text-slate-900">
          Daftar Materi yang Sudah Dituntaskan
        </h2>

        {stats.completedMaterialsCount === 0 ? (
          <div className="mt-4 rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-6 text-center">
            <p className="text-sm font-semibold text-slate-700">
              Belum ada materi yang ditandai selesai.
            </p>
            <Link to="/materi" className="btn-primary mt-3 py-2 text-xs sm:text-sm">
              Mulai Materi Pertama
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {LEARNING_CATEGORIES.flatMap((cat) =>
              cat.materials
                .filter((mat) => isMaterialCompleted(mat.id))
                .map((mat) => (
                  <Link
                    key={mat.id}
                    to={`/materi/${cat.id}/${mat.id}`}
                    className="flex items-center justify-between gap-3 rounded-xl border border-green-200 bg-green-50/50 p-3.5 transition hover:border-green-400 hover:bg-green-50"
                  >
                    <div className="flex items-center gap-3">
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-green-600" />
                      <div>
                        <p className="text-xs font-bold text-green-700">{cat.title}</p>
                        <p className="text-sm font-bold text-slate-900">{mat.title}</p>
                      </div>
                    </div>
                    <span className="text-xs font-semibold text-green-700">Baca Ulang</span>
                  </Link>
                ))
            )}
          </div>
        )}
      </section>

      {/* Tabel Riwayat Nilai Kuis */}
      <section className="card-surface overflow-hidden">
        <div className="flex items-center justify-between border-b border-slate-100 p-6">
          <div className="flex items-center gap-2">
            <Trophy className="h-5 w-5 text-green-600" />
            <h2 className="text-lg font-extrabold text-slate-900">Riwayat Nilai Kuis</h2>
          </div>
          <span className="text-xs font-semibold text-slate-500">
            Total {progress.quizHistory.length} riwayat
          </span>
        </div>

        {progress.quizHistory.length === 0 ? (
          <div className="p-8 text-center">
            <Award className="mx-auto h-10 w-10 text-slate-300" />
            <p className="mt-2 text-sm font-semibold text-slate-600">
              Belum ada riwayat pengerjaan kuis.
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Selesaikan materi pada suatu kategori lalu kerjakan kuisnya untuk melihat hasil di sini.
            </p>
          </div>
        ) : (
          <>
            {/* Tampilan Kartu Ringkas untuk HP (< sm) */}
            <div className="divide-y divide-slate-100 sm:hidden">
              {progress.quizHistory.map((item) => (
                <div key={item.id} className="space-y-2 p-4">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-bold text-slate-900">{item.categoryTitle}</p>
                    <span
                      className={`inline-flex shrink-0 items-center rounded-full px-2.5 py-0.5 text-xs font-bold ${
                        item.passed
                          ? 'bg-green-100 text-green-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {item.passed ? 'Lulus' : 'Belum Lulus'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-slate-400" />
                      {formatDateTime(item.timestamp)}
                    </span>
                    <span>
                      Benar {item.correctCount}/{item.totalQuestions} •{' '}
                      <strong className="text-slate-900">Skor {item.score}</strong>
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Tampilan Tabel untuk Tablet & Desktop (>= sm) */}
            <div className="hidden overflow-x-auto sm:block">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs font-bold uppercase text-slate-500">
                  <tr>
                    <th className="px-6 py-3.5">Waktu</th>
                    <th className="px-6 py-3.5">Kategori Kuis</th>
                    <th className="px-6 py-3.5">Benar</th>
                    <th className="px-6 py-3.5">Skor</th>
                    <th className="px-6 py-3.5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {progress.quizHistory.map((item) => (
                    <tr key={item.id} className="hover:bg-slate-50/70">
                      <td className="whitespace-nowrap px-6 py-3.5 text-xs text-slate-500">
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="h-3.5 w-3.5 text-slate-400" />
                          {formatDateTime(item.timestamp)}
                        </span>
                      </td>
                      <td className="px-6 py-3.5 font-bold text-slate-900">{item.categoryTitle}</td>
                      <td className="px-6 py-3.5 text-slate-600">
                        {item.correctCount} / {item.totalQuestions}
                      </td>
                      <td className="px-6 py-3.5 font-extrabold text-slate-900">{item.score}</td>
                      <td className="px-6 py-3.5">
                        <span
                          className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold ${
                            item.passed
                              ? 'bg-green-100 text-green-800'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {item.passed ? 'Lulus' : 'Belum Lulus'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </section>
    </div>
  );
}
