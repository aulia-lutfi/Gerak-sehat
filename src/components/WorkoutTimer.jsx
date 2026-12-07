import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Timer, CheckCircle2, Flame } from 'lucide-react';

const TOTAL_SECONDS = 10 * 60; // 10 menit = 600 detik

const PHASES = [
  {
    id: 'pemanasan',
    label: 'Fase 1: Pemanasan Dinamis',
    rangeText: 'Menit 0–2',
    startElapsed: 0,
    endElapsed: 120,
    cue: 'Putar leher, bahu, pinggul, dan pergelangan kaki perlahan agar sendi siap bergerak.',
  },
  {
    id: 'kardio',
    label: 'Fase 2: Kardio Ringan',
    rangeText: 'Menit 2–5',
    startElapsed: 120,
    endElapsed: 300,
    cue: 'Lakukan Jumping Jacks (40 dtk kerja, 20 dtk jeda) dan High Knees dengan napas teratur.',
  },
  {
    id: 'kekuatan',
    label: 'Fase 3: Kekuatan Inti (Squat & Plank)',
    rangeText: 'Menit 5–9',
    startElapsed: 300,
    endElapsed: 540,
    cue: 'Lakukan Bodyweight Squat 12–15 repetisi dan tahan posisi Plank 20–30 detik (2 set).',
  },
  {
    id: 'pendinginan',
    label: 'Fase 4: Pendinginan & Napas Dalam',
    rangeText: 'Menit 9–10',
    startElapsed: 540,
    endElapsed: 600,
    cue: 'Tarik napas dalam lewat hidung, hembuskan perlahan, dan regangkan otot paha serta bahu.',
  },
];

function formatTime(totalSec) {
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export default function WorkoutTimer() {
  const [secondsLeft, setSecondsLeft] = useState(TOTAL_SECONDS);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef(null);

  const elapsedSeconds = TOTAL_SECONDS - secondsLeft;
  const progressPct = Math.min(100, Math.round((elapsedSeconds / TOTAL_SECONDS) * 100));
  const isFinished = secondsLeft === 0;

  const activePhase =
    PHASES.find((p) => elapsedSeconds >= p.startElapsed && elapsedSeconds < p.endElapsed) ||
    PHASES[PHASES.length - 1];

  useEffect(() => {
    if (!isRunning) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      return;
    }

    intervalRef.current = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRunning]);

  const handleToggle = () => {
    if (isFinished) {
      setSecondsLeft(TOTAL_SECONDS);
      setIsRunning(true);
      return;
    }
    setIsRunning((prev) => !prev);
  };

  const handleReset = () => {
    setIsRunning(false);
    setSecondsLeft(TOTAL_SECONDS);
  };

  const handleJumpToPhase = (startElapsed) => {
    setIsRunning(false);
    setSecondsLeft(TOTAL_SECONDS - startElapsed);
  };

  return (
    <section
      className="overflow-hidden rounded-2xl border-2 border-green-200 bg-gradient-to-br from-green-50 via-white to-emerald-50/70 p-5 shadow-soft sm:p-6"
      aria-label="Stopwatch dan Timer Latihan 10 Menit"
    >
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-600 text-white shadow-sm">
            <Timer className="h-6 w-6" />
          </div>
          <div>
            <h3 className="text-base font-extrabold text-slate-900 sm:text-lg">
              Timer Latihan Praktis 10 Menit
            </h3>
            <p className="text-xs font-medium text-slate-600">
              Tekan Mulai dan ikuti panduan gerakan di setiap fase waktu
            </p>
          </div>
        </div>

        <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-800">
          <Flame className="h-3.5 w-3.5 text-green-600" />
          Waktu Berjalan: {formatTime(elapsedSeconds)}
        </span>
      </div>

      {/* Tampilan Waktu Utama & Kontrol */}
      <div className="mt-5 grid items-center gap-5 rounded-2xl border border-green-200/80 bg-white p-4 sm:p-5 md:grid-cols-12">
        <div className="text-center md:col-span-5 md:text-left">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Sisa Waktu</p>
          <div className="mt-1 font-mono text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            {formatTime(secondsLeft)}
          </div>
          <div className="mt-4 flex flex-wrap justify-center gap-2.5 md:justify-start">
            <button
              type="button"
              onClick={handleToggle}
              className="btn-primary px-5 py-2.5"
            >
              {isRunning ? (
                <>
                  <Pause className="h-4 w-4" />
                  <span>Jeda</span>
                </>
              ) : isFinished ? (
                <>
                  <RotateCcw className="h-4 w-4" />
                  <span>Mulai Ulang</span>
                </>
              ) : (
                <>
                  <Play className="h-4 w-4" />
                  <span>{elapsedSeconds > 0 ? 'Lanjutkan' : 'Mulai Latihan'}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="btn-secondary px-4 py-2.5"
              title="Reset timer ke 10:00"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Panduan Fase Aktif */}
        <div className="space-y-3 md:col-span-7">
          {isFinished ? (
            <div className="rounded-xl border border-green-300 bg-green-50 p-4 text-green-900">
              <div className="flex items-center gap-2 font-bold">
                <CheckCircle2 className="h-5 w-5 text-green-600" />
                <span>Luar Biasa! Latihan 10 Menit Selesai!</span>
              </div>
              <p className="mt-1 text-sm text-green-800">
                Minumlah air putih secukupnya dan lanjutkan menandai materi ini selesai.
              </p>
            </div>
          ) : (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-extrabold uppercase tracking-wide text-green-700">
                  {activePhase.label}
                </span>
                <span className="rounded-md bg-white px-2 py-0.5 text-xs font-bold text-slate-600 shadow-sm">
                  {activePhase.rangeText}
                </span>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-700">{activePhase.cue}</p>
            </div>
          )}

          {/* Progress Bar Latihan */}
          <div>
            <div className="mb-1 flex justify-between text-xs font-semibold text-slate-500">
              <span>Progres Sesi</span>
              <span>{progressPct}%</span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-green-600 transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          {/* Tombol Lompat Fase Praktis */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            {PHASES.map((phase) => {
              const isCurrent = !isFinished && activePhase.id === phase.id;
              return (
                <button
                  key={phase.id}
                  type="button"
                  onClick={() => handleJumpToPhase(phase.startElapsed)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                    isCurrent
                      ? 'bg-green-600 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-green-100 hover:text-green-800'
                  }`}
                >
                  {phase.rangeText}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
