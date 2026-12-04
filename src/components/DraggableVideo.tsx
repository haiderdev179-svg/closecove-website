"use client";

import React, { useEffect, useRef, useState } from "react";
import { Maximize, Pause, Play, Volume2, VolumeX, X } from "lucide-react";

// Button size (circle + label): smaller on phones
const sizeFor = () => (document.documentElement.clientWidth < 640 ? { W: 60, H: 62, MARGIN: 12 } : { W: 88, H: 88, MARGIN: 28 });

/** A floating play button you can drag anywhere. A click (not a drag) opens the explainer video. */
export default function DraggableVideo() {
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  const [open, setOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  const drag = useRef({ active: false, moved: false, startX: 0, startY: 0, originX: 0, originY: 0 });

  useEffect(() => {
    const first = sizeFor();
    setCompact(document.documentElement.clientWidth < 640);
    setPos({ x: document.documentElement.clientWidth - first.W - first.MARGIN, y: document.documentElement.clientHeight - first.H - first.MARGIN - 8 });
    const onResize = () => {
      const { W, H, MARGIN } = sizeFor();
      setCompact(document.documentElement.clientWidth < 640);
      setPos((p) =>
        p
          ? {
              x: Math.max(0, Math.min(p.x, document.documentElement.clientWidth - W - MARGIN / 2)),
              y: Math.max(0, Math.min(p.y, document.documentElement.clientHeight - H - MARGIN / 2)),
            }
          : p
      );
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (!pos) return null;

  const onPointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { active: true, moved: false, startX: e.clientX, startY: e.clientY, originX: pos.x, originY: pos.y };
  };
  const onPointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const d = drag.current;
    if (!d.active) return;
    const dx = e.clientX - d.startX;
    const dy = e.clientY - d.startY;
    if (!d.moved && Math.hypot(dx, dy) < 6) return; // small movement still counts as a click
    d.moved = true;
    const { W, H, MARGIN } = sizeFor();
    setPos({
      x: Math.max(MARGIN / 2, Math.min(document.documentElement.clientWidth - W - MARGIN / 2, d.originX + dx)),
      y: Math.max(MARGIN / 2, Math.min(document.documentElement.clientHeight - H - MARGIN / 2, d.originY + dy)),
    });
  };
  const onPointerUp = () => {
    const d = drag.current;
    d.active = false;
    if (!d.moved) setOpen(true);
  };

  return (
    <>
      <button
        type="button"
        aria-label="Play the CloseCove explainer video (drag to move)"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={() => (drag.current.active = false)}
        style={{ left: pos.x, top: pos.y, width: compact ? 60 : 88, height: compact ? 62 : 88, touchAction: "none" }}
        className="fixed z-[60] flex cursor-grab flex-col items-center gap-1.5 transition-transform hover:scale-105 active:cursor-grabbing"
      >
        <span className="relative h-10 w-10 flex-none sm:h-16 sm:w-16">
          <span aria-hidden="true" className="pointer-events-none absolute inset-0 animate-ping rounded-full bg-[#F26A21] opacity-20 sm:opacity-30" />
          <span aria-hidden="true" className="pointer-events-none absolute inset-0 hidden animate-ping rounded-full bg-[#F26A21] opacity-20 sm:block" style={{ animationDelay: "0.7s" }} />
          <span aria-hidden="true" className="pointer-events-none absolute inset-0 hidden animate-ping rounded-full bg-[#F26A21] opacity-10 sm:block" style={{ animationDelay: "1.4s" }} />
          <span className="absolute inset-0 flex items-center justify-center rounded-full border-2 border-white bg-accent shadow-lg shadow-black/25 sm:border-4">
            <Play className="ml-0.5 h-4 w-4 fill-white text-white sm:h-7 sm:w-7" />
          </span>
        </span>
        <span className="whitespace-nowrap rounded-full bg-[#10222F] px-1.5 py-px text-[8px] font-medium text-white sm:px-2 sm:py-0.5 sm:text-[10px]">
          Click to watch
        </span>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-4"
          onClick={(e) => e.target === e.currentTarget && setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="CloseCove explainer video"
        >
          <div className="relative w-full max-w-3xl">
            <button
              type="button"
              aria-label="Close video"
              onClick={() => setOpen(false)}
              className="absolute -top-11 right-0 flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
            >
              <X className="h-5 w-5" />
            </button>
            <PopupVideo />
          </div>
        </div>
      )}
    </>
  );
}

const fmt = (t: number) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`;

/** The explainer with our own flat control bar under the picture (no dark fade over the video). */
function PopupVideo() {
  // Phones get the portrait (vertical) version; this only renders after a click, so window is available.
  const [portrait] = useState(() => typeof window !== "undefined" && window.matchMedia("(max-width: 639px)").matches);
  const wrap = useRef<HTMLDivElement>(null);
  const vid = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(false);
  const [time, setTime] = useState(0);
  const [dur, setDur] = useState(0);
  const [fs, setFs] = useState(false);

  useEffect(() => {
    const onFs = () => setFs(document.fullscreenElement === wrap.current);
    document.addEventListener("fullscreenchange", onFs);
    return () => document.removeEventListener("fullscreenchange", onFs);
  }, []);

  const goFullscreen = () => {
    if (document.fullscreenElement) {
      document.exitFullscreen?.();
      return;
    }
    const el = wrap.current;
    if (el?.requestFullscreen) el.requestFullscreen().catch(() => {});
    else (vid.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null)?.webkitEnterFullscreen?.(); // iPhone
  };

  // Phones often refuse to autoplay with sound. Try with sound first, then muted, and show the true state.
  useEffect(() => {
    const v = vid.current;
    if (!v) return;
    v.play().catch(() => {
      v.muted = true;
      setMuted(true);
      v.play().catch(() => setPlaying(false));
    });
  }, []);

  const toggle = () => {
    const v = vid.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  return (
    <div ref={wrap} className={fs ? "flex h-screen w-screen flex-col bg-black" : `overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-[0_8px_40px_rgba(0,0,0,0.12)] ${portrait ? "mx-auto w-fit max-w-full" : ""}`}>
      <video
        ref={vid}
        className={fs ? "min-h-0 w-full flex-1 cursor-pointer bg-black object-contain" : portrait ? "mx-auto block aspect-[9/16] h-[calc(100dvh-170px)] max-h-[640px] w-auto max-w-full cursor-pointer" : "block aspect-video h-auto w-full cursor-pointer"}
        autoPlay
        playsInline
        preload="auto"
        aria-label="CloseCove explainer video"
        onClick={toggle}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDur(e.currentTarget.duration)}
      >
        <source key={portrait ? "p" : "l"} src={(portrait ? "/videos/closecove-explainer-portrait.mp4" : "/videos/closecove-explainer-web.mp4") + "#t=0.1"} type="video/mp4" />
      </video>
      <div className={`flex items-center gap-1.5 px-3 py-2.5 sm:gap-3 sm:px-4 ${fs ? "bg-black text-white" : "bg-white text-[#10222F]"}`}>
        <button type="button" onClick={toggle} aria-label={playing ? "Pause" : "Play"} className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-zinc-500/20">
          {playing ? <Pause className="h-4 w-4 fill-current" /> : <Play className="ml-0.5 h-4 w-4 fill-current" />}
        </button>
        <input
          type="range"
          min={0}
          max={dur || 0}
          step={0.1}
          value={time}
          aria-label="Seek"
          onChange={(e) => {
            if (vid.current) vid.current.currentTime = Number(e.target.value);
          }}
          className="h-1 min-w-0 flex-1 cursor-pointer accent-[#F26A21]"
        />
        <span className="whitespace-nowrap text-right text-[11px] tabular-nums text-[#3B5565] sm:w-[84px] sm:text-xs">
          {fmt(time)} / {fmt(dur)}
        </span>
        <button
          type="button"
          aria-label={muted ? "Unmute" : "Mute"}
          onClick={() => {
            if (vid.current) vid.current.muted = !muted;
            setMuted(!muted);
          }}
          className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-zinc-500/20"
        >
          {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
        </button>
        <button type="button" aria-label="Full screen" onClick={goFullscreen} className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-zinc-500/20">
          <Maximize className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
