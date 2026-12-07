import React from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  XCircle,
  RotateCcw,
  ArrowRight,
  Trophy,
  AlertCircle,
  BarChart3,
} from 'lucide-react';
import { PASSING_SCORE } from '../data/learningData';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export default function QuizReview({
  category,
  questions,
  answers,
  result,
  nextCategory,
  onRetry,
}) {
  const { score, correctCount, totalQuestions, passed } = result;

  return (
    <div className="space-y-6">
      {/* Kartu Skor Akhir */}
      <section
        className={`rounded-2xl border-2 p-6 text-center shadow-soft sm:p-8 ${
          passed
            ? 'border-green-300 bg-gradient-to-b from-green-50 to-white'
            : 'border-amber-300 bg-gradient-to-b from-amber-50/70 to-white'
        }`}
      >
        <div
          className={`mx-auto flex h-16 w-16 items-center justify-center rounded-2xl ${
            passed ? 'bg-green-600 text-white' : 'bg-amber-500 text-white'
          }`}
        >
          {passed ? <Trophy className="h-8 w-8" /> : <AlertCircle className="h-8 w-8" />}
        </div>

        <div className="mt-4">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider ${
              passed ? 'bg-green-100 text-green-800' : 'bg-amber-100 text-amber-800'
            }`}
          >
            {passed ? 'Lulus Kuis Kategori' : 'Belum Lulus (Ulangi Kuis)'}
          </span>
          <h2 className="mt-3 text-2xl font-extrabold text-slate-900 sm:text-3xl">
            Skor Akhir: <span className={passed ? 'text-green-600' : 'text-amber-600'}>{score}</span>
          </h2>
          <p className="mt-1.5 text-sm text-slate-600">
            Kamu menjawab benar <strong>{correctCount}</strong> dari{' '}
            <strong>{totalQuestions}</strong> soal pada {category.quizTitle}. (KKM kelulusan:{' '}
            <strong>{PASSING_SCORE}</strong>)
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button type="button" onClick={onRetry} className="btn-secondary">
            <RotateCcw className="h-4 w-4" />
            <span>Ulangi Kuis</span>
          </button>

          {passed && nextCategory ? (
            <Link
              to={`/materi/${nextCategory.id}/${nextCategory.materials[0].id}`}
              className="btn-primary"
            >
              <span>Lanjut ke Kategori {nextCategory.title}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          ) : passed ? (
            <Link to="/progres" className="btn-primary">
              <BarChart3 className="h-4 w-4" />
              <span>Lihat Ringkasan Progres</span>
            </Link>
          ) : (
            <Link to="/materi" className="btn-secondary">
              <span>Tinjau Materi Kembali</span>
            </Link>
          )}
        </div>
      </section>

      {/* Pembahasan Jawaban Lengkap */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-extrabold text-slate-900 sm:text-xl">
            Pembahasan Jawaban ({totalQuestions} Soal)
          </h3>
          <span className="text-xs font-semibold text-slate-500">
            Urutan soal sesuai materi
          </span>
        </div>

        <div className="space-y-4">
          {questions.map((q, index) => {
            const userAnswerIndex = answers[q.id];
            const isCorrect = userAnswerIndex === q.correctIndex;

            return (
              <div
                key={q.id}
                className={`rounded-2xl border bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-soft ${
                  isCorrect ? 'border-green-200 hover:border-green-300' : 'border-rose-200 hover:border-rose-300'
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wide text-slate-400">
                    Soal {index + 1} • {q.materialTitle}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold ${
                      isCorrect
                        ? 'bg-green-100 text-green-800'
                        : 'bg-rose-100 text-rose-700'
                    }`}
                  >
                    {isCorrect ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Benar
                      </>
                    ) : (
                      <>
                        <XCircle className="h-3.5 w-3.5" />
                        Kurang Tepat
                      </>
                    )}
                  </span>
                </div>

                <p className="mt-2 text-base font-bold text-slate-900">{q.question}</p>

                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  <div
                    className={`rounded-xl border p-3 text-sm ${
                      isCorrect
                        ? 'border-green-200 bg-green-50 text-green-900'
                        : 'border-rose-200 bg-rose-50 text-rose-900'
                    }`}
                  >
                    <p className="text-xs font-bold uppercase opacity-75">Jawaban Kamu</p>
                    <p className="mt-0.5 font-semibold">
                      {userAnswerIndex !== undefined
                        ? `${OPTION_LETTERS[userAnswerIndex]}. ${q.options[userAnswerIndex]}`
                        : 'Tidak dijawab'}
                    </p>
                  </div>

                  <div className="rounded-xl border border-green-200 bg-green-50/70 p-3 text-sm text-green-900">
                    <p className="text-xs font-bold uppercase text-green-700">Jawaban Benar</p>
                    <p className="mt-0.5 font-semibold">
                      {OPTION_LETTERS[q.correctIndex]}. {q.options[q.correctIndex]}
                    </p>
                  </div>
                </div>

                <div className="mt-3 rounded-xl bg-slate-50 p-3 text-sm text-slate-700">
                  <span className="font-bold text-slate-900">Pembahasan: </span>
                  {q.explanation}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
