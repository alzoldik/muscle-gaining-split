import React from 'react';
import {
  AlertTriangle,
  CalendarClock,
  CheckCircle2,
  Monitor,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import {
  DELOAD_REMINDER,
  DOCTOR_WARNING_CARD,
  MOBILITY_MOVES,
  MOBILITY_NOTE,
  MOBILITY_REST_DAY_NOTE,
  MobilityDayKind,
  POSTURE_CARD,
} from '../data/mobilityData';
import type { WorkoutDay } from '../data/workoutData';
import { MobilityCard } from './MobilityCard';

interface MobilitySectionProps {
  programName: string;
  day: WorkoutDay;
  doneMoveIds: string[];
  onToggleMove: (moveId: string) => void;
  onResetDay: () => void;
  onStartTimer: (seconds: number, label: string) => void;
}

function getMobilityDayKind(day: WorkoutDay): MobilityDayKind {
  if (day.isRestDay) return 'rest';
  return day.focus ?? 'upper';
}

export const MobilitySection: React.FC<MobilitySectionProps> = ({
  programName,
  day,
  doneMoveIds,
  onToggleMove,
  onResetDay,
  onStartTimer,
}) => {
  const dayKind = getMobilityDayKind(day);
  const doneCount = MOBILITY_MOVES.filter((m) => doneMoveIds.includes(m.id)).length;
  const cleanTitle = day.title.replace('🛌', '').trim();

  return (
    <div
      id="mobility-routine"
      className="mt-10 pt-8 border-t border-slate-200 dark:border-slate-800/80 scroll-mt-20"
    >
      {/* Section Header */}
      <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-amber-600 dark:text-amber-400">
            <span>{programName}</span>
            <span aria-hidden="true">·</span>
            <span>
              {day.dayLabel} ({cleanTitle})
            </span>
          </div>
          <h3 className="mt-1 text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
            روتين الحركة والليونة
          </h3>
        </div>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111622] text-xs font-semibold font-mono-num text-slate-700 dark:text-slate-200 min-h-[36px]">
            <CheckCircle2
              className={`w-3.5 h-3.5 ${
                doneCount === MOBILITY_MOVES.length
                  ? 'text-emerald-500'
                  : 'text-slate-400 dark:text-slate-500'
              }`}
            />
            <span>
              {doneCount}/{MOBILITY_MOVES.length}
            </span>
          </span>

          <button
            type="button"
            onClick={onResetDay}
            disabled={doneCount === 0}
            aria-label={`تصفير روتين الحركة والليونة لـ ${day.dayLabel}`}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-45 disabled:cursor-not-allowed transition-colors min-h-[36px] whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>تصفير</span>
          </button>
        </div>
      </div>

      {/* Rest-day highlight note */}
      {day.isRestDay && (
        <div className="mb-3 rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-4 py-3 flex items-center gap-2 text-sm font-bold text-emerald-800 dark:text-emerald-300">
          <Sparkles className="w-4 h-4 shrink-0" />
          <span>{MOBILITY_REST_DAY_NOTE}</span>
        </div>
      )}

      {/* General note above the cards */}
      <p className="mb-5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
        {MOBILITY_NOTE}
      </p>

      {/* 6 Mobility Moves Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {MOBILITY_MOVES.map((move) => {
          const isImportant = move.importantOn.includes(dayKind);
          const done = doneMoveIds.includes(move.id);
          return (
            <MobilityCard
              key={move.id}
              move={move}
              isImportant={isImportant}
              done={done}
              onToggleDone={() => onToggleMove(move.id)}
              onStartTimer={
                move.timerSeconds
                  ? () => onStartTimer(move.timerSeconds!, move.nameAr)
                  : undefined
              }
            />
          );
        })}
      </div>

      {/* Two Info Cards below the moves */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Card A: ظبّط قعدتك */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111622] p-5">
          <div className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white">
            <Monitor className="w-4 h-4 text-sky-500 shrink-0" />
            <h4>{POSTURE_CARD.title}</h4>
          </div>
          <ul className="mt-3 space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {POSTURE_CARD.points.map((point, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-sky-500 shrink-0" aria-hidden="true" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Card B: امتى تكشف (warning style, amber/red) */}
        <div className="rounded-xl border border-rose-500/40 dark:border-rose-500/35 bg-rose-50/80 dark:bg-rose-950/20 p-5">
          <div className="flex items-center gap-2 text-base font-bold text-rose-700 dark:text-rose-300">
            <AlertTriangle className="w-4 h-4 text-rose-500 shrink-0" />
            <h4>{DOCTOR_WARNING_CARD.title}</h4>
          </div>
          <ul className="mt-3 space-y-2 text-xs sm:text-sm text-slate-800 dark:text-rose-100/90 leading-relaxed">
            {DOCTOR_WARNING_CARD.points.map((point, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span
                  className="mt-1.5 w-1.5 h-1.5 rounded-full bg-amber-500 dark:bg-rose-400 shrink-0"
                  aria-hidden="true"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Single deload reminder line under the two info cards */}
      <p className="mt-4 flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-300">
        <CalendarClock className="w-4 h-4 text-amber-500 shrink-0" />
        <span>{DELOAD_REMINDER}</span>
      </p>
    </div>
  );
};
