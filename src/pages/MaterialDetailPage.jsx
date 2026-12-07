import React from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Lightbulb,
  Lock,
  Sparkles,
  Award,
} from 'lucide-react';
import { getMaterialById } from '../data/learningData';
import { useProgress } from '../hooks/useProgress';
import WorkoutTimer from '../components/WorkoutTimer';

export default function MaterialDetailPage() {
  const { categoryId, materialId } = useParams();
  const navigate = useNavigate();
  const {
    isMaterialUnlocked,
    isMaterialCompleted,
    completeMaterial,
    isCategoryPassed,
  } = useProgress();

  const found = getMaterialById(categoryId, materialId);

  if (!found) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
        <h1 className="text-2xl font-extrabold text-slate-900">Materi Tidak Ditemukan</h1>
        <p className="mt-2 text-sm text-slate-600">
          Tautan materi yang kamu buka tidak tersedia. Silakan kembali ke daftar materi.
        </p>
        <Link to="/materi" className="btn-primary mt-6">
          Kembali ke Daftar Materi
        </Link>
      </div>
    );
  }

  const { category, material, index } = found;
  const unlocked = isMaterialUnlocked(category.id, material.id);
  const completed = isMaterialCompleted(material.id);

  if (!unlocked) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-card">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-500">
            <Lock className="h-7 w-7" />
          </div>
          <h1 className="mt-4 text-xl font-extrabold text-slate-900 sm:text-2xl">
            Materi Ini Masih Terkunci
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Sesuai alur belajar berurutan di Gerak Sehat, selesaikan materi dan kuis kategori
            sebelumnya terlebih dahulu untuk membuka <strong>{material.title}</strong>.
          </p>
          <Link to="/materi" className="btn-primary mt-6">
            <ArrowLeft className="h-4 w-4" />
            <span>Kembali ke Daftar Materi</span>
          </Link>
        </div>
      </div>
    );
  }

  const prevMaterial = index > 0 ? category.materials[index - 1] : null;
  const nextMaterial =
    index < category.materials.length - 1 ? category.materials[index + 1] : null;
  const categoryQuizPassed = isCategoryPassed(category.id);

  const handleCompleteAndNext = () => {
    completeMaterial(material.id);
    if (nextMaterial) {
      navigate(`/materi/${category.id}/${nextMaterial.id}`);
    } else {
      navigate(`/kuis/${category.id}`);
    }
  };

  return (
    <div className="mx-auto max-w-4xl space-y-8 px-4 py-8 sm:px-6 sm:py-10">
      {/* Breadcrumb & Status */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <nav className="flex items-center gap-2 text-xs font-semibold text-slate-500 sm:text-sm">
          <Link to="/materi" className="transition hover:text-green-700">
            Materi Belajar
          </Link>
          <span>/</span>
          <span className="text-slate-700">{category.title}</span>
          <span>/</span>
          <span className="text-green-700 font-bold">
            Materi {category.order}.{index + 1}
          </span>
        </nav>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
            <Clock className="h-3.5 w-3.5" />
            {material.duration}
          </span>
          {completed && (
            <span className="inline-flex items-center gap-1 rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-800">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Sudah Dituntaskan
            </span>
          )}
        </div>
      </div>

      {/* Konten Fokus Membaca */}
      <article className="space-y-7 rounded-3xl border border-slate-200/90 bg-white p-6 shadow-card sm:p-8">
        <header className="space-y-3 border-b border-slate-100 pb-6">
          <span className="inline-flex items-center rounded-lg bg-green-100 px-2.5 py-1 text-xs font-bold text-green-800">
            Kategori {category.order}: {category.title}
          </span>
          <h1 className="text-2xl font-extrabold leading-snug text-slate-900 sm:text-3xl">
            {material.title}
          </h1>
          <p className="rounded-xl border border-green-100 bg-green-50/70 p-4 text-sm font-medium leading-relaxed text-green-950 sm:text-base">
            <strong>Intisari: </strong>
            {material.summary}
          </p>
        </header>

        {/* Ilustrasi Visual Materi */}
        <figure className="group overflow-hidden rounded-2xl border border-green-100 bg-slate-50 p-3 transition-all duration-300 hover:border-green-300 hover:shadow-sm">
          <img
            src={material.illustration}
            alt={material.title}
            className="mx-auto h-auto w-full max-w-2xl rounded-xl transition-transform duration-500 group-hover:scale-[1.015]"
          />
          <figcaption className="mt-2.5 text-center text-xs font-medium text-slate-500">
            {material.illustrationCaption}
          </figcaption>
        </figure>

        {/* Timer 10 Menit khusus kategori Latihan 10 Menit */}
        {category.hasTimer && <WorkoutTimer />}

        {/* Penjelasan Inti */}
        <section className="space-y-4">
          <h2 className="text-lg font-extrabold text-slate-900">Penjelasan Inti</h2>
          <div className="space-y-3.5 text-sm leading-relaxed text-slate-700 sm:text-base">
            {material.explanation.split('\n\n').map((paragraph, pIdx) => (
              <p key={pIdx}>{paragraph}</p>
            ))}
          </div>
        </section>

        {/* Poin Utama */}
        <section className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-sm">
          <div className="flex items-center gap-2 text-base font-extrabold text-green-900">
            <Sparkles className="h-5 w-5 text-green-600" />
            <h2>Poin Penting yang Wajib Diingat</h2>
          </div>
          <ul className="mt-3 space-y-2.5">
            {material.keyPoints.map((point, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700 sm:text-base">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-600" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Kotak Contoh Penerapan */}
        <section className="rounded-2xl border border-amber-200 bg-amber-50/60 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-amber-300 hover:shadow-sm">
          <div className="flex items-center gap-2 text-base font-extrabold text-amber-900">
            <Lightbulb className="h-5 w-5 text-amber-600" />
            <h2>{material.example.title}</h2>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-amber-950/90 sm:text-base">
            {material.example.content}
          </p>
        </section>
      </article>

      {/* Navigasi Bawah: Sebelumnya / Tandai Selesai & Lanjut */}
      <div className="flex flex-col-reverse items-stretch justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:p-5">
        {prevMaterial ? (
          <Link
            to={`/materi/${category.id}/${prevMaterial.id}`}
            className="btn-secondary"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Materi Sebelumnya</span>
          </Link>
        ) : (
          <Link to="/materi" className="btn-secondary">
            <ArrowLeft className="h-4 w-4" />
            <span>Daftar Materi</span>
          </Link>
        )}

        <button
          type="button"
          onClick={handleCompleteAndNext}
          className="btn-primary px-6 py-3"
        >
          {nextMaterial ? (
            <>
              <span>Tandai Selesai &amp; Lanjut ke Materi Berikutnya</span>
              <ArrowRight className="h-4 w-4" />
            </>
          ) : (
            <>
              <Award className="h-4 w-4" />
              <span>
                {categoryQuizPassed
                  ? 'Tandai Selesai & Tinjau Kuis'
                  : 'Tandai Selesai & Mulai Kuis Kategori'}
              </span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
