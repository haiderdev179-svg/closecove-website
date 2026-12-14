"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import styles from "./HolidayOffer.module.css";

// $100 off the setup fee until the end of December 31, 2026, US Eastern. Everything here switches itself off after that.
const OFFER_END = Date.parse("2027-01-01T00:00:00-05:00");
export const OFFER_AMOUNT = 100;

// Starts as true so the server and the first render match, then follows the clock.
export function useHolidayOffer() {
  const [active, setActive] = useState(true);
  useEffect(() => {
    const check = () => setActive(Date.now() < OFFER_END);
    check();
    const timer = setInterval(check, 1000);
    return () => clearInterval(timer);
  }, []);
  return active;
}

export function useSetupFee(base: number) {
  return useHolidayOffer() ? base - OFFER_AMOUNT : base;
}

export function SetupPrice({ base, tone = "light" }: { base: number; tone?: "light" | "dark" }) {
  const active = useHolidayOffer();
  if (!active) return <>${base}</>;
  return (
    <>
      <span
        className={`mr-2 align-middle rounded-md px-1.5 py-0.5 text-[16px] font-semibold line-through decoration-2 ${
          tone === "dark" ? "bg-red-500/15 text-red-400" : "bg-red-500/10 text-red-600 dark:bg-red-500/15 dark:text-red-400"
        }`}
        title="Price before the holiday offer"
      >
        ${base}
      </span>
      ${base - OFFER_AMOUNT}
    </>
  );
}

const LIGHTS = ["#ff5a4f", "#ffd166", "#4cc9f0", "#7ae582"];
const CONFETTI = ["#F26A21", "#ffd166", "#4cc9f0", "#7ae582", "#ffffff"];

type Piece = { kind: "pop" | "rain"; style: React.CSSProperties };

// A burst from the gift box plus confetti raining over the whole screen, menu bar included.
function makeParty(from: DOMRect): Piece[] {
  const x = from.left + from.width / 2;
  const y = from.top + from.height / 2;
  const width = window.innerWidth;
  const height = window.innerHeight;
  const rand = (min: number, max: number) => min + Math.random() * (max - min);
  const piece = (kind: Piece["kind"], i: number, extra: Record<string, string | number>): Piece => {
    const size = rand(7, 12);
    return {
      kind,
      style: {
        width: size,
        height: i % 3 === 0 ? size : size * 1.6,
        borderRadius: i % 3 === 0 ? "50%" : 2,
        background: CONFETTI[i % 4],
        ...extra,
      } as React.CSSProperties,
    };
  };
  const few = width < 600;
  return [
    ...Array.from({ length: few ? 50 : 110 }, (_, i) =>
      piece("pop", i, {
        left: x,
        top: y,
        "--x": `${rand(0, width) - x}px`,
        "--y": `${rand(0, height * 0.75) - y}px`,
        animationDuration: `${rand(1.8, 2.8)}s`,
      })
    ),
    ...Array.from({ length: few ? 60 : 140 }, (_, i) =>
      piece("rain", i, {
        left: rand(0, width),
        top: -20,
        "--x": `${rand(-80, 80)}px`,
        "--y": `${height + 40}px`,
        animationDuration: `${rand(2, 3.4)}s`,
        animationDelay: `${rand(0, 0.9)}s`,
      })
    ),
  ];
}

// Shown once the box is open: the old setup fee gets crossed out and the number counts down to the new one.
function DropPrice({ plan, base, still = false }: { plan: string; base: number; still?: boolean }) {
  // still: the price has already counted down, so show it as it is
  const [value, setValue] = useState(still ? base - OFFER_AMOUNT : base);

  useEffect(() => {
    if (still) return;
    let frame = 0;
    let begin = 0;
    const step = (now: number) => {
      if (!begin) begin = now;
      const t = Math.min(1, Math.max(0, (now - begin - 700) / 1100));
      setValue(Math.round(base - OFFER_AMOUNT * t));
      if (t < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [base, still]);

  return (
    <div className={styles.tag}>
      <span className={styles.string} aria-hidden="true" />
      <div className={styles.tagBody}>
        <span className="text-[11px]">{plan} setup</span>
        <s className={styles.old}>${base}</s>
        <strong aria-label={`$${base - OFFER_AMOUNT}`}>${value}</strong>
      </div>
    </div>
  );
}

export function HolidayBanner({ className = "" }: { className?: string }) {
  const active = useHolidayOffer();
  const [left, setLeft] = useState<number | null>(null);
  const [open, setOpen] = useState(false);
  const [party, setParty] = useState<Piece[]>([]);

  useEffect(() => {
    if (!party.length) return;
    const timer = setTimeout(() => setParty([]), 4500);
    return () => clearTimeout(timer);
  }, [party]);

  // The prices stay in the page while the section folds shut, then are removed
  const [showPrices, setShowPrices] = useState(false);
  useEffect(() => {
    if (open) return setShowPrices(true);
    const timer = setTimeout(() => setShowPrices(false), 750);
    return () => clearTimeout(timer);
  }, [open]);

  // Ten seconds after opening, the box leaves and the new prices take its place, so the card gets shorter
  const [leaving, setLeaving] = useState(false);
  const [collected, setCollected] = useState(false);
  useEffect(() => {
    if (!open) return;
    const fade = setTimeout(() => setLeaving(true), 10000);
    const swap = setTimeout(() => {
      setCollected(true);
      setOpen(false);
    }, 10500);
    return () => {
      clearTimeout(fade);
      clearTimeout(swap);
      setLeaving(false);
    };
  }, [open]);

  const toggleGift = (event: React.MouseEvent<HTMLButtonElement>) => {
    // Ease the box upright from wherever the wiggle had it, instead of snapping
    const box = event.currentTarget.firstElementChild as HTMLElement;
    const from = getComputedStyle(box).transform;
    if (!open && from !== "none") box.animate?.([{ transform: from }, { transform: "none" }], { duration: 300, easing: "ease-out" });
    setParty(open ? [] : makeParty(event.currentTarget.getBoundingClientRect()));
    setOpen(!open);
  };

  useEffect(() => {
    const tick = () => setLeft(Math.max(0, Math.floor((OFFER_END - Date.now()) / 1000)));
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, []);

  if (!active) return null;

  const units: [string, number | null][] = [
    ["days", left === null ? null : Math.floor(left / 86400)],
    ["hrs", left === null ? null : Math.floor(left / 3600) % 24],
    ["min", left === null ? null : Math.floor(left / 60) % 60],
    ["sec", left === null ? null : left % 60],
  ];

  return (
    <aside aria-label="Holiday offer" className={`${styles.banner} ${className}`}>
      <div className={styles.lights} aria-hidden="true">
        {Array.from({ length: 20 }, (_, i) => (
          <span key={i} style={{ background: LIGHTS[i % 4], animationDelay: `${(i % 4) * 0.3}s` }} />
        ))}
      </div>

      <div className={styles.text}>
        <div className="text-xl font-semibold">
          Merry savings: <span className="text-[#F26A21]">{collected ? "you just saved $100" : "your gift is inside"}</span>
        </div>
        <div className="text-[15px] mt-2.5">First month free. Ends December 31.</div>
      </div>

      <div className={styles.countdown}>
        {units.map(([name, value]) => (
          <div key={name}>
            <b>{value === null ? "–" : value}</b>
            <span>{name}</span>
          </div>
        ))}
      </div>

      {collected ? (
        <div className={styles.collected}>
          <DropPrice plan="Starter" base={300} still />
          <DropPrice plan="Growth" base={650} still />
        </div>
      ) : (
      <button
        type="button"
        className={`${styles.gift} ${open ? styles.open : ""} ${leaving ? styles.leaving : ""}`}
        onClick={toggleGift}
        aria-label={open ? "Close the gift box" : "Open your gift"}
        aria-expanded={open}
      >
        <span className={styles.jiggle} aria-hidden="true">
          <span className={styles.prize}>
            $100 off
            <small>setup fee</small>
          </span>
          <span className={styles.box} />
          <span className={styles.lid}>
            <span className={styles.bow} />
          </span>
        </span>
      </button>
      )}
      <div className={`${styles.reveal} ${open ? styles.shown : ""}`}>
        <div className={styles.revealInner}>
          {(open || showPrices) && (
            <div className={styles.prices}>
              <DropPrice plan="Starter" base={300} />
              <DropPrice plan="Growth" base={650} />
            </div>
          )}
        </div>
      </div>
      {party.length > 0 &&
        createPortal(
          <div className={styles.party} aria-hidden="true">
            {party.map((p, i) => (
              <span key={i} className={styles[p.kind]} style={p.style} />
            ))}
          </div>,
          document.body
        )}
      <span className="sr-only" role="status">{open || collected ? "$100 off the setup fee" : ""}</span>
    </aside>
  );
}
