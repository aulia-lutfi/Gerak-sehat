import React from 'react';
import { Link } from 'react-router-dom';
import {
  Lock,
  CheckCircle2,
  PlayCircle,
  BookOpen,
  Award,
  Timer,
  ArrowRight,
  ChevronRight,
} from 'lucide-react';
import { useProgress } from '../hooks/useProgress';
import { PASSING_SCORE } from '../data/learningData';

export default function CategoryCard({ category, searchQuery = '' }) {
  const {
    getCategoryStatus,
    isMaterialCompleted,
    isMaterialUnlocked,
    isQuizUnlocked,
    isCategoryPassed,
    getBestScore,
  } = useProgress();

  const status = getCategoryStatus(category.id);
  const isLocked = status === 'locked';
  const isCompleted = status === 'completed';
  const quizUnlocked = isQuizUnlocked(category.id);
  const quizPassed = isCategoryPassed(category.id);
  const bestScore = getBestScore(category.id);

  const completedCount = category.materials.filter((m) => isMaterialCompleted(m.id)).length;
  const totalMaterials = category.materials.length;

  // Tentukan materi pertama yang belum selesai atau materi pertama untuk CTA
  const nextMaterial =
    category.materials.find((m) => !isMaterialCompleted(m.id) && isMaterialUnlocked(category.id, m.id)) ||
    category.materials[0];

  const statusConfig = {
    locked: {
      label: 'Terkunci',
      badgeClass: 'border-slate-200 bg-slate-100 text-slate-600',
      icon: Lock,
      borderClass: 'border-slate-200 bg-slate-50/80 opacity-75 cursor-not-allowed select-none',
    },
    in_progress: {
      label: 'Sedang Dipelajari',
      badgeClass: 'border-amber-200 bg-amber-50 text-amber-800',
      icon: PlayCircle,
      borderClass: 'card-hover border-green-200 bg-white shadow-soft hover:border-green-400',
    },
    completed: {
      label: 'Selesai',
      badgeClass: 'border-green-200 bg-green-100 text-green-800',
      icon: CheckCircle2,
      borderClass: 'card-hover border-green-300 bg-white shadow-soft hover:border-green-400',
    },
  };

  const currentStatus = statusConfig[status];
  const StatusIcon = currentStatus.icon;

  // Filter materi jika ada pencarian aktif
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const visibleMaterials = normalizedQuery
    ? category.materials.filter(
        (m) =>
          m.title.toLowerCase().includes(normalizedQuery) ||
          m.summary.toLowerCase().includes(normalizedQuery) ||
          category.title.toLowerCase().includes(normalizedQuery)
      )
    : category.materials;

  return (
    <article
      className={`rounded-2xl border p-5 transition-all duration-200 sm:p-6 ${currentStatus.borderClass}`}
    >
      {/* Header Kategori */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center rounded-lg bg-green-600 px-2.5 py-1 text-xs font-bold text-white">
              Kategori {category.order}
            </span>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold ${currentStatus.badgeClass}`}
            >
              <StatusIcon className="h-3.5 w-3.5" />
              {currentStatus.label}
            </span>
            {category.hasTimer && (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                <Timer className="h-3.5 w-3.5" />
                Timer 10 Menit
              </span>
            )}
          </div>

          <div>
            <h2 className="text-xl font-extrabold text-slate-900 sm:text-2xl">{category.title}</h2>
            <p className="text-sm font-semibold text-green-700">{category.subtitle}</p>
          </div>
          <p className="max-w-2xl text-sm leading-relaxed text-slate-600">{category.description}</p>
        </div>

        {/* Ringkasan Progres Kategori */}
        <div className="flex w-full shrink-0 flex-row items-center justify-between gap-4 rounded-xl border border-slate-200/80 bg-slate-50 px-4 py-3 sm:w-auto sm:min-w-[190px] sm:flex-col sm:items-end">
          <div className="text-left sm:text-right">
            <span className="text-xs font-semibold text-slate-500">Materi Tuntas</span>
            <p className="text-lg font-extrabold text-slate-900">
              {completedCount} / {totalMaterials}
            </p>
          </div>
          <div className="text-right">
            <span className="text-xs font-semibold text-slate-500">Kuis (KKM {PASSING_SCORE})</span>
            <p className={`text-sm font-bold ${quizPassed ? 'text-green-600' : 'text-slate-700'}`}>
              {quizPassed
                ? `Lulus (${bestScore})`
                : bestScore !== null
                  ? `Terbaik: ${bestScore}`
                  : 'Belum dikerjakan'}
            </p>
          </div>
        </div>
      </div>

      {/* Daftar Materi di Dalam Kategori */}
      <div className="mt-5 space-y-2.5">
        {visibleMaterials.map((material) => {
          const matIndex = category.materials.findIndex((m) => m.id === material.id);
          const matCompleted = isMaterialCompleted(material.id);
          const matUnlocked = isMaterialUnlocked(category.id, material.id);

          if (!matUnlocked) {
            return (
              <div
                key={material.id}
                aria-disabled="true"
                className="flex cursor-not-allowed select-none items-center justify-between gap-3 rounded-xl border border-slate-200/80 bg-slate-100/80 px-4 py-3 text-slate-500"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-200 text-slate-500">
                    <Lock className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-600">
                      {category.order}.{matIndex + 1} {material.title}
                    </p>
                    <p className="text-xs text-slate-500">
                      {isLocked
                        ? `Selesaikan & lulus kuis Kategori ${category.order - 1} untuk membuka`
                        : 'Tuntaskan materi sebelumnya terlebih dahulu'}
                    </p>
                  </div>
                </div>
                <span className="hidden text-xs font-semibold sm:inline">Terkunci</span>
              </div>
            );
          }

          return (
            <Link
              key={material.id}
              to={`/materi/${category.id}/${material.id}`}
              className="group flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-green-400 hover:bg-green-50/50 hover:shadow-sm"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors ${
                    matCompleted
                      ? 'bg-green-100 text-green-700'
                      : 'bg-green-600 text-white group-hover:bg-green-700'
                  }`}
                >
                  {matCompleted ? (
                    <CheckCircle2 className="h-5 w-5" />
                  ) : (
                    <BookOpen className="h-4 w-4" />
                  )}
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900 group-hover:text-green-800">
                    {category.order}.{matIndex + 1} {material.title}
                  </p>
                  <p className="text-xs text-slate-500">
                    {material.duration} • {material.questions.length} soal kuis terkait
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                    matCompleted
                      ? 'bg-green-100 text-green-800'
                      : 'bg-emerald-50 text-emerald-700'
                  }`}
                >
                  {matCompleted ? 'Selesai' : 'Buka Materi'}
                </span>
                <ChevronRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-green-600" />
              </div>
            </Link>
          );
        })}
      </div>

      {/* Footer Aksi Kategori: Lanjut Materi / Kuis Kategori */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
        <div className="text-xs font-medium text-slate-500">
          {isLocked ? (
            <span className="inline-flex items-center gap-1.5 text-slate-500">
              <Lock className="h-3.5 w-3.5" />
              Kategori ini terbuka otomatis setelah lulus kuis kategori sebelumnya (skor ≥ {PASSING_SCORE}).
            </span>
          ) : quizUnlocked ? (
            <span className="inline-flex items-center gap-1.5 text-green-700 font-semibold">
              <Award className="h-4 w-4" />
              Semua materi kategori selesai! {quizPassed ? 'Kamu sudah lulus kuis ini.' : 'Saatnya mengerjakan kuis kategori.'}
            </span>
          ) : (
            <span>Pelajari semua materi secara berurutan untuk membuka Kuis Kategori ({totalMaterials * 5} soal).</span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {!isLocked && (
            <Link
              to={`/materi/${category.id}/${nextMaterial.id}`}
              className={quizUnlocked ? 'btn-secondary py-2.5 text-xs sm:text-sm' : 'btn-primary py-2.5 text-xs sm:text-sm'}
            >
              <span>{isCompleted ? 'Baca Ulang Materi' : 'Lanjut Belajar'}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          )}

          {quizUnlocked && (
            <Link
              to={`/kuis/${category.id}`}
              className="btn-primary py-2.5 text-xs sm:text-sm"
            >
              <Award className="h-4 w-4" />
              <span>{quizPassed ? 'Ulangi Kuis' : 'Kerjakan Kuis Sekarang'}</span>
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
