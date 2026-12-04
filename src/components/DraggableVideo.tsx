"use client";

import React, { useEffect, useRef, useState } from "react";
import { Play, X } from "lucide-react";

const W = 88; // button width (circle + label)
const H = 88; // button height
const MARGIN = 28;

/** A floating play button you can drag anywhere. A click (not a drag) opens the explainer video. */
export default function DraggableVideo() {
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  const [open, setOpen] = useState(false);
  const drag = useRef({ active: false, moved: false, startX: 0, startY: 0, originX: 0, originY: 0 });

  useEffect(() => {
    setPos({ x: document.documentElement.clientWidth - W - MARGIN, y: document.documentElement.clientHeight - H - MARGIN - 8 });
    const onResize = () =>
      setPos((p) =>
        p
          ? {
              x: Math.min(p.x, document.documentElement.clientWidth - W - MARGIN),
              y: Math.min(p.y, document.documentElement.clientHeight - H - MARGIN),
            }
          : p
      );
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
        style={{ left: pos.x, top: pos.y, width: W, height: H, touchAction: "none" }}
        className="fixed z-[60] flex cursor-grab flex-col items-center gap-1.5 transition-transform hover:scale-105 active:cursor-grabbing"
      >
        <span className="relative h-16 w-16 flex-none">
          <span aria-hidden="true" className="pointer-events-none absolute inset-0 animate-ping rounded-full bg-[#F26A21] opacity-30" />
          <span aria-hidden="true" className="pointer-events-none absolute inset-0 animate-ping rounded-full bg-[#F26A21] opacity-20" style={{ animationDelay: "0.7s" }} />
          <span aria-hidden="true" className="pointer-events-none absolute inset-0 animate-ping rounded-full bg-[#F26A21] opacity-10" style={{ animationDelay: "1.4s" }} />
          <span className="absolute inset-0 flex items-center justify-center rounded-full border-4 border-white bg-accent shadow-lg shadow-black/25">
            <Play className="ml-0.5 h-7 w-7 fill-white text-white" />
          </span>
        </span>
        <span className="whitespace-nowrap rounded-full bg-[#10222F] px-2 py-0.5 text-[10px] font-medium text-white">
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
            <div className="overflow-hidden rounded-2xl border border-zinc-200 shadow-[0_8px_40px_rgba(0,0,0,0.12)]">
              <video className="block aspect-video h-auto w-full" controls autoPlay playsInline aria-label="CloseCove explainer video">
              <source src="/videos/closecove-explainer-web.mp4" type="video/mp4" />
            </video>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
