import React, { useState, useMemo, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Lock,
  Send,
  HelpCircle,
} from 'lucide-react';
import {
  LEARNING_CATEGORIES,
  PASSING_SCORE,
  getCategoryById,
  getCategoryQuizQuestions,
} from '../data/learningData';
import { useProgress } from '../hooks/useProgress';
import QuizReview from '../components/QuizReview';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export default function QuizPage() {
  const { categoryId } = useParams();
  const { isQuizUnlocked, recordQuizAttempt } = useProgress();

  const category = getCategoryById(categoryId);
  // Soal & urutan opsi TIDAK diacak sesuai spesifikasi
  const questions = useMemo(() => getCategoryQuizQuestions(categoryId), [categoryId]);

  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [submittedResult, setSubmittedResult] = useState(null);

  // Reset state kuis jika berpindah kategori
  useEffect(() => {
    setCurrentIdx(0);
    setAnswers({});
    setSubmittedResult(null);
  }, [categoryId]);

  if (!category) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
        <h1 className="text-2xl font-extrabold text-slate-900">Kuis Tidak Ditemukan</h1>
        <Link to="/materi" className="btn-primary mt-6">
          Kembali ke Daftar Materi
        </Link>
      </div>
    );
  }

  const unlocked = isQuizUnlocked(category.id);

  if (!unlocked) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-card">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-500">
            <Lock className="h-7 w-7" />
          </div>
          <h1 className="mt-4 text-xl font-extrabold text-slate-900 sm:text-2xl">
            Kuis Belum Terbuka
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Selesaikan seluruh materi pada kategori <strong>{category.title}</strong> terlebih
            dahulu sebelum mengerjakan {category.quizTitle}.
          </p>
          <Link to="/materi" className="btn-primary mt-6">
            <ArrowLeft className="h-4 w-4" />
            <span>Kembali ke Daftar Materi</span>
          </Link>
        </div>
      </div>
    );
  }

  const catIndex = LEARNING_CATEGORIES.findIndex((c) => c.id === category.id);
  const nextCategory =
    catIndex >= 0 && catIndex < LEARNING_CATEGORIES.length - 1
      ? LEARNING_CATEGORIES[catIndex + 1]
      : null;

  const answeredCount = Object.keys(answers).length;
  const totalQuestions = questions.length;
  const allAnswered = answeredCount === totalQuestions;
  const progressPct = totalQuestions > 0 ? Math.round((answeredCount / totalQuestions) * 100) : 0;

  const handleSelectOption = (questionId, optionIndex) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: optionIndex,
    }));
  };

  const handleSubmitQuiz = () => {
    if (!allAnswered) return;
    let correctCount = 0;
    questions.forEach((q) => {
      if (answers[q.id] === q.correctIndex) {
        correctCount += 1;
      }
    });
    const score = Math.round((correctCount / totalQuestions) * 100);
    const attempt = recordQuizAttempt({
      categoryId: category.id,
      categoryTitle: category.title,
      score,
      correctCount,
      totalQuestions,
    });
    setSubmittedResult(attempt);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRetry = () => {
    setAnswers({});
    setCurrentIdx(0);
    setSubmittedResult(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (submittedResult) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
        <QuizReview
          category={category}
          questions={questions}
          answers={answers}
          result={submittedResult}
          nextCategory={nextCategory}
          onRetry={handleRetry}
        />
      </div>
    );
  }

  const activeQuestion = questions[currentIdx];
  const selectedOption = answers[activeQuestion.id];

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8 sm:px-6 sm:py-10">
      {/* Header Kuis */}
      <div className="rounded-2xl border border-green-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <Link
              to="/materi"
              className="inline-flex items-center gap-1 text-xs font-bold text-green-700 hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Kembali ke Daftar Materi
            </Link>
            <h1 className="mt-1.5 text-xl font-extrabold text-slate-900 sm:text-2xl">
              {category.quizTitle}
            </h1>
            <p className="mt-0.5 text-xs font-medium text-slate-500 sm:text-sm">
              {totalQuestions} Soal Pilihan Ganda • Tanpa Batas Waktu • KKM Kelulusan:{' '}
              <strong className="text-green-700">{PASSING_SCORE}</strong>
            </p>
          </div>

          <div className="rounded-xl bg-green-50 px-4 py-2.5 text-right">
            <span className="text-xs font-semibold text-green-800">Terjawab</span>
            <p className="text-lg font-extrabold text-green-700">
              {answeredCount} / {totalQuestions}
            </p>
          </div>
        </div>

        {/* Progress Bar Pengerjaan */}
        <div className="mt-4">
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-green-600 transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Nomor Soal Navigator */}
        <div className="mt-4 flex flex-wrap gap-2">
          {questions.map((q, idx) => {
            const isCurrent = idx === currentIdx;
            const isAnswered = answers[q.id] !== undefined;
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => setCurrentIdx(idx)}
                className={`flex h-9 w-9 items-center justify-center rounded-xl text-xs font-bold transition ${
                  isCurrent
                    ? 'bg-green-600 text-white ring-4 ring-green-500/20'
                    : isAnswered
                      ? 'border border-green-300 bg-green-100 text-green-800'
                      : 'border border-slate-200 bg-slate-50 text-slate-600 hover:border-green-300'
                }`}
                aria-label={`Buka soal nomor ${idx + 1}`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>
      </div>

      {/* Kartu Pertanyaan Aktif */}
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-green-50 px-3 py-1 text-xs font-bold text-green-800">
            <HelpCircle className="h-3.5 w-3.5 text-green-600" />
            Soal {currentIdx + 1} dari {totalQuestions}
          </span>
          <span className="text-xs font-semibold text-slate-400">
            Topik: {activeQuestion.materialTitle}
          </span>
        </div>

        <h2 className="mt-4 text-lg font-extrabold leading-snug text-slate-900 sm:text-xl">
          {activeQuestion.question}
        </h2>

        <div className="mt-6 space-y-3">
          {activeQuestion.options.map((optionText, optIdx) => {
            const isSelected = selectedOption === optIdx;
            return (
              <button
                key={optIdx}
                type="button"
                onClick={() => handleSelectOption(activeQuestion.id, optIdx)}
                className={`flex w-full items-center gap-3.5 rounded-2xl border-2 p-4 text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm ${
                  isSelected
                    ? 'border-green-600 bg-green-50 text-green-950 shadow-sm'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-green-300 hover:bg-green-50/30'
                }`}
              >
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-sm font-extrabold ${
                    isSelected
                      ? 'bg-green-600 text-white'
                      : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {OPTION_LETTERS[optIdx]}
                </span>
                <span className="flex-1 text-sm font-semibold sm:text-base">{optionText}</span>
                {isSelected && <CheckCircle2 className="h-5 w-5 shrink-0 text-green-600" />}
              </button>
            );
          })}
        </div>

        {/* Navigasi Soal & Tombol Submit */}
        <div className="mt-8 flex flex-col-reverse items-stretch justify-between gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:flex-wrap sm:items-center">
          <button
            type="button"
            onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
            disabled={currentIdx === 0}
            className="btn-secondary w-full sm:w-auto"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Sebelumnya</span>
          </button>

          <div className="flex flex-col items-stretch gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
            {currentIdx < totalQuestions - 1 && (
              <button
                type="button"
                onClick={() => setCurrentIdx((i) => Math.min(totalQuestions - 1, i + 1))}
                className="btn-secondary w-full border-green-300 text-green-800 hover:bg-green-50 sm:w-auto"
              >
                <span>Soal Berikutnya</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            )}

            <button
              type="button"
              onClick={handleSubmitQuiz}
              disabled={!allAnswered}
              className="btn-primary w-full sm:w-auto"
              title={
                allAnswered
                  ? 'Kumpulkan semua jawaban dan lihat skor'
                  : `Jawab seluruh ${totalQuestions} soal terlebih dahulu`
              }
            >
              {allAnswered ? (
                <>
                  <Send className="h-4 w-4" />
                  <span>Selesai &amp; Lihat Nilai</span>
                </>
              ) : (
                <>
                  <Award className="h-4 w-4" />
                  <span>Jawab Semua Soal ({answeredCount}/{totalQuestions})</span>
                </>
              )}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
