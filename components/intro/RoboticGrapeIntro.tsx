"use client";

import { useEffect, useRef } from "react";
import styles from "./RoboticGrapeIntro.module.css";

const SESSION_KEY = "nhan-portfolio:intro-seen";
const DURATION_MS = 2800;

export default function RoboticGrapeIntro() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const dismissRef = useRef<() => void>(() => { });

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    try {
      if (sessionStorage.getItem(SESSION_KEY)) return;
      if (motion.matches) {
        sessionStorage.setItem(SESSION_KEY, "true");
        return;
      }
    } catch {
      // Storage may be blocked. The independently rendered page stays usable.
      return;
    }

    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement;
    let finished = false;
    let timeout: ReturnType<typeof setTimeout>;

    const restore = () => {
      const heldFocus = dialog.contains(document.activeElement);
      dialog.close();
      document.body.style.overflow = previousOverflow;
      if (heldFocus) {
        document.getElementById("main-content")?.focus({ preventScroll: true });
      }
    };
    const dismiss = () => {
      if (finished) return;
      finished = true;
      clearTimeout(timeout);
      try {
        sessionStorage.setItem(SESSION_KEY, "true");
      } catch {
        // A write failure must never prevent dismissal or scroll restoration.
      }
      restore();
    };
    dismissRef.current = dismiss;

    try {
      dialog.showModal();
      document.body.style.overflow = "hidden";
      // Independent of animation events: a CSS failure cannot leave a modal open.
      timeout = setTimeout(dismiss, DURATION_MS);
    } catch {
      restore();
      return;
    }
    const onMotionChange = () => {
      if (motion.matches) dismiss();
    };
    motion.addEventListener("change", onMotionChange);
    return () => {
      clearTimeout(timeout);
      motion.removeEventListener("change", onMotionChange);
      dialog.close();
      document.body.style.overflow = previousOverflow;
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) {
        previousFocus.focus({ preventScroll: true });
      }
      dismissRef.current = () => { };
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className={styles.overlay}
      aria-label="Robotic grape portfolio introduction"
      onCancel={(event) => {
        event.preventDefault();
        dismissRef.current();
      }}
    >
      <div className={styles.curtainLeft} />
      <div className={styles.curtainRight} />
      <svg className={styles.scene} viewBox="0 0 800 480" aria-hidden="true">
        <defs>
          <linearGradient id="grape" x2="0.8" y2="1">
            <stop stopColor="#b9a1ef" />
            <stop offset="1" stopColor="#7551b1" />
          </linearGradient>
        </defs>
        <ellipse className={styles.shadow} cx="400" cy="369" rx="96" ry="12" fill="#060e20" opacity=".5" />
        <g className={styles.grapeEntrance}>
          <g className={styles.halfLeft}>
            <path d="M400 164 C295 140 296 324 363 344 Q382 350 400 337 Z" fill="url(#grape)" stroke="#cebaf4" strokeWidth="3" />
            <path d="M345 206 Q332 226 335 244" fill="none" stroke="#eee5ff" strokeWidth="9" strokeLinecap="round" opacity=".65" />
            <path d="M399 165 Q388 139 405 126" fill="none" stroke="#72cbb6" strokeWidth="8" strokeLinecap="round" />
            <path d="M400 145 Q423 113 449 138 Q428 164 400 145" fill="#66b7a5" />
          </g>
          <g className={styles.halfRight}>
            <path d="M400 164 C505 140 504 324 437 344 Q418 350 400 337 Z" fill="url(#grape)" stroke="#cebaf4" strokeWidth="3" />
            <path d="M458 247 Q466 281 448 305" fill="none" stroke="#624095" strokeWidth="6" strokeLinecap="round" opacity=".4" />
          </g>
        </g>
        {[false, true].map((right) => (
          <g key={String(right)} transform={right ? "translate(800 0) scale(-1 1)" : undefined}>
            <g className={styles.arm}>
              <path d="M58 342 L142 265 L216 296 L286 251" fill="none" stroke="#111d34" strokeWidth="38" strokeLinejoin="round" strokeLinecap="round" />
              <path d="M58 342 L142 265 L216 296 L286 251" fill="none" stroke="#d5e4f1" strokeWidth="26" strokeLinejoin="round" strokeLinecap="round" />
              <path d="M71 340 L143 276 M224 287 L276 253" stroke="#8cabc7" strokeWidth="6" strokeLinecap="round" />
              {[[142, 265], [216, 296], [286, 251]].map(([cx, cy]) => (
                <g key={cx}>
                  <circle cx={cx} cy={cy} r="19" fill="#5c829c" stroke="#e7f4fc" strokeWidth="3" />
                  <circle cx={cx} cy={cy} r="7" fill="#70d4c1" />
                </g>
              ))}
              <path d="M286 251 L310 251" stroke="#d5e4f1" strokeWidth="14" strokeLinecap="round" />
              <g className={styles.gripperTop}>
                <path d="M310 251 L322 227 L339 227" fill="none" stroke="#a9c6df" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M335 227 L343 227" stroke="#75d7c1" strokeWidth="8" strokeLinecap="round" />
              </g>
              <g className={styles.gripperBottom}>
                <path d="M310 251 L322 275 L339 275" fill="none" stroke="#a9c6df" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M335 275 L343 275" stroke="#75d7c1" strokeWidth="8" strokeLinecap="round" />
              </g>
            </g>
          </g>
        ))}
      </svg>
      <button className={styles.skip} onClick={() => dismissRef.current()} autoFocus>
        Skip intro <span aria-hidden="true">↗</span>
      </button>
    </dialog>
  );
}
