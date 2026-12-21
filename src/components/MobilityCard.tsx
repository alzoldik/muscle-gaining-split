import React, { useRef } from 'react';
import { Check, ExternalLink, Maximize2, Sparkles, Timer } from 'lucide-react';
import type { MobilityMove } from '../data/mobilityData';
import { openVideoFullscreen } from './fullscreen';
import { SafeImage } from './SafeImage';

interface MobilityCardProps {
  move: MobilityMove;
  isImportant: boolean;
  done: boolean;
  onToggleDone: () => void;
  onStartTimer?: () => void;
}

export const MobilityCard: React.FC<MobilityCardProps> = ({
  move,
  isImportant,
  done,
  onToggleDone,
  onStartTimer,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  return (
    <article
      className={`rounded-xl border transition-colors bg-white dark:bg-[#111622] overflow-hidden flex flex-col ${
        done
          ? 'border-emerald-500/60 ring-1 ring-emerald-500/25'
          : isImportant
            ? 'border-amber-500/45 dark:border-amber-500/35'
            : 'border-slate-200 dark:border-slate-800'
      }`}
    >
      {/* Looping video or static illustration */}
      {move.videoUrl ? (
        <button
          type="button"
          onClick={() => openVideoFullscreen(videoRef.current)}
          aria-label={`تكبير فيديو ${move.nameAr}`}
          className="relative block w-full aspect-video bg-white border-b border-slate-200 dark:border-slate-800 group"
        >
          <video
            ref={videoRef}
            src={move.videoUrl}
            poster={move.posterUrl}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            disablePictureInPicture
            aria-label={`${move.nameAr} (${move.nameEn})`}
            className="w-full h-full object-contain"
          />
          <span className="absolute bottom-2 left-2 inline-flex items-center gap-1 px-2 py-1 rounded-md bg-black/60 text-white text-[11px] font-semibold opacity-90 group-hover:opacity-100">
            <Maximize2 className="w-3 h-3" />
            تكبير
          </span>
        </button>
      ) : (
        <div className="w-full aspect-video bg-white border-b border-slate-200 dark:border-slate-800 overflow-hidden flex items-center justify-center">
          <SafeImage
            src={move.posterUrl}
            alt={`${move.nameAr} (${move.nameEn})`}
            className="w-full h-full object-contain"
          />
        </div>
      )}

      {/* Card Body */}
      <div className="p-4 flex-1 flex flex-col gap-3">
        <div className="flex items-start justify-between gap-2.5">
          <div className="min-w-0 flex-1">
            {isImportant && (
              <span className="mb-1.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-500/15 border border-amber-500/35 text-amber-700 dark:text-amber-300 text-[11px] font-bold">
                <Sparkles className="w-3 h-3 shrink-0" />
                مهم النهارده
              </span>
            )}
            <h4 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white leading-snug">
              {move.nameAr}
            </h4>
            <div
              className="mt-0.5 text-xs text-slate-500 dark:text-slate-400 truncate"
              dir="ltr"
            >
              {move.nameEn}
            </div>
          </div>

          {/* Done Checkbox */}
          <button
            type="button"
            role="checkbox"
            aria-checked={done}
            aria-label={`تم ${move.nameAr}`}
            onClick={onToggleDone}
            className={`inline-flex items-center justify-center gap-1 px-2.5 h-9 rounded-lg border text-xs font-bold transition-colors shrink-0 ${
              done
                ? 'border-emerald-500 bg-emerald-500 text-slate-950'
                : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:border-amber-500'
            }`}
          >
            <span
              className={`w-4 h-4 rounded flex items-center justify-center border ${
                done
                  ? 'border-slate-950/30 bg-slate-950/10'
                  : 'border-slate-400 dark:border-slate-500'
              }`}
              aria-hidden="true"
            >
              {done && <Check className="w-3 h-3 stroke-[3]" />}
            </span>
            <span>{done ? 'تم' : 'عملته'}</span>
          </button>
        </div>

        {/* Dose */}
        <div className="inline-flex items-center w-fit px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 text-xs font-semibold font-mono-num text-slate-800 dark:text-slate-200">
          {move.dose}
        </div>

        {/* Cues */}
        <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
          {move.cues.map((cue, idx) => (
            <li key={idx} className="flex items-start gap-1.5">
              <span className="font-mono-num text-amber-600 dark:text-amber-400 font-bold shrink-0">
                {idx + 1}.
              </span>
              <span>{cue}</span>
            </li>
          ))}
        </ul>

        {/* Actions: Optional 30s Timer + YouTube Link */}
        <div className="mt-auto pt-2 flex items-center gap-2">
          {move.timerSeconds && onStartTimer && (
            <button
              type="button"
              onClick={onStartTimer}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-700 dark:text-emerald-300 text-xs font-semibold min-h-[38px] whitespace-nowrap transition-colors"
            >
              <Timer className="w-3.5 h-3.5" />
              <span>مؤقت ٣٠ث</span>
            </button>
          )}
          <a
            href={move.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-red-50 dark:hover:bg-red-950/30 hover:border-red-300 dark:hover:border-red-800 text-slate-800 dark:text-slate-100 text-xs font-semibold min-h-[38px] whitespace-nowrap transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5 text-red-500" />
            <span>يوتيوب</span>
          </a>
        </div>
      </div>
    </article>
  );
};
