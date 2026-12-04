import { useRef, useState } from 'react';
import { Captions, Clapperboard, Download, Play } from 'lucide-react';

interface ModuleVideoPlayerProps {
  moduleId: number;
  video: { title: string; duration?: string; src: string; poster: string };
  onOpenAnimation?: () => void;
}

export function ModuleVideoPlayer({ moduleId, video, onOpenAnimation }: ModuleVideoPlayerProps) {
  const [activated, setActivated] = useState(false);
  const [failed, setFailed] = useState(false);
  const playerRef = useRef<HTMLVideoElement>(null);
  const titleId = `video-title-${moduleId}`;

  const startPlayback = () => {
    const player = playerRef.current;
    if (!player) return;

    setActivated(true);
    setFailed(false);
    player.poster = video.poster;
    player.src = video.src;
    void player.play().catch(() => {
      // Browser playback policy can reject play() independently of a media
      // error. Native controls remain available in that case.
    });
    requestAnimationFrame(() => player.focus({ preventScroll: true }));
  };

  return (
    <div
      id={`module-video-${moduleId}`}
      role="tabpanel"
      aria-labelledby={`module-video-tab-${moduleId}`}
      className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
    >
      <div className="space-y-2 p-4 sm:p-6">
        <p className="flex flex-wrap items-center gap-2 text-xs font-semibold text-blue-800">
          <Clapperboard aria-hidden="true" size={16} />
          Video Modul {String(moduleId).padStart(2, '0')}
          {video.duration && <span className="rounded-full bg-blue-50 px-2 py-0.5 tabular-nums">{video.duration}</span>}
        </p>
        <h3 id={titleId} className="text-lg font-bold leading-snug text-slate-900 sm:text-xl">{video.title}</h3>
        <p className="text-sm leading-relaxed text-slate-600">
          Bandingkan cerita di kiri dengan baris Python yang disorot di kanan. Untuk membaca kode lebih nyaman di ponsel, putar layar mendatar atau gunakan layar penuh.
        </p>
      </div>

      <div className="relative aspect-video overflow-hidden bg-slate-950">
        <video
          ref={playerRef}
          controls={activated}
          playsInline
          preload="none"
          tabIndex={activated ? 0 : -1}
          aria-hidden={!activated}
          aria-labelledby={titleId}
          onError={() => {
            if (playerRef.current?.getAttribute('src')) setFailed(true);
          }}
          className="h-full w-full object-contain focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-blue-400"
        >
          Pemutar video tidak didukung. Gunakan tautan unduhan MP4 di bawah.
        </video>

        {!activated && (
          <div className="absolute inset-0 flex items-center justify-center overflow-hidden bg-linear-to-br from-slate-950 via-slate-900 to-teal-950">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 grid grid-cols-2 gap-px opacity-70">
              <div className="grid content-center justify-items-center gap-4 border-r border-teal-300/25">
                <div className="h-8 w-8 rounded-lg border border-teal-200/40 bg-teal-200/10 sm:h-14 sm:w-14" />
                <div className="h-2 w-1/3 rounded-full bg-teal-200/15" />
              </div>
              <div className="mx-auto grid w-1/2 content-center gap-2 sm:gap-3">
                <div className="h-2 rounded-full bg-amber-200/20" />
                <div className="h-2 w-4/5 rounded-full bg-teal-200/20" />
                <div className="h-2 w-3/5 rounded-full bg-sky-200/20" />
              </div>
            </div>
            <button
              type="button"
              onClick={startPlayback}
              className="relative inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-slate-900 shadow-lg hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <Play size={18} fill="currentColor" aria-hidden="true" />
              Putar video
            </button>
          </div>
        )}
      </div>

      <div className="space-y-3 p-4 sm:p-6">
        {failed && (
          <p role="status" className="rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-950">
            Video tidak bisa diputar di sini. Gunakan unduhan MP4 atau coba kembali nanti.
          </p>
        )}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
          <a href={video.src} download className="inline-flex min-h-10 items-center gap-2 font-semibold text-blue-800 underline decoration-blue-300 underline-offset-4 hover:text-blue-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800">
            <Download size={16} aria-hidden="true" /> Unduh MP4
          </a>
          {onOpenAnimation && (
            <button type="button" onClick={onOpenAnimation} className="min-h-10 text-left font-semibold text-blue-800 underline decoration-blue-300 underline-offset-4 hover:text-blue-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800">
              Telusuri animasi interaktif
            </button>
          )}
        </div>
        <p className="flex items-center gap-2 text-xs text-slate-600">
          <Captions size={16} aria-hidden="true" /> Video dilengkapi teks di layar.
        </p>
      </div>
    </div>
  );
}
