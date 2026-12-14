"use client";

import React, { useEffect, useState } from "react";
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

export function HolidayBanner({ className = "" }: { className?: string }) {
  const active = useHolidayOffer();
  const [left, setLeft] = useState<number | null>(null);
  const [open, setOpen] = useState(false);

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
        <div className="text-base font-semibold">
          Merry savings: <span className="text-[#F26A21]">$100 off setup</span>
        </div>
        <div className="text-[13px]">First month free. Ends December 31.</div>
      </div>

      <div className={styles.countdown}>
        {units.map(([name, value]) => (
          <div key={name}>
            <b>{value === null ? "–" : value}</b>
            <span>{name}</span>
          </div>
        ))}
      </div>

      <button
        type="button"
        className={`${styles.gift} ${open ? styles.open : ""}`}
        onClick={() => setOpen((v) => !v)}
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
        {open &&
          Array.from({ length: 24 }, (_, i) => (
            <span
              key={i}
              aria-hidden="true"
              className={styles.confetti}
              style={
                {
                  background: CONFETTI[i % 5],
                  "--x": `${((i * 37) % 150) - 90}px`,
                  "--y": `${-((i * 53) % 80) - 8}px`,
                } as React.CSSProperties
              }
            />
          ))}
      </button>
      <span className="sr-only" role="status">{open ? "$100 off the setup fee" : ""}</span>
    </aside>
  );
}
