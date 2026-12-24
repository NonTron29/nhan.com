"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type PointerEvent } from "react";
import FruitIcon from "./FruitIcon";
import { advanceGame, createGame, segmentHitsCircle, sliceFruit, MAX_STRIKES, type Game } from "./fruit-game";
import { getBestScore, saveBestScore, subscribeToBestScore } from "./best-score";
import styles from "./FruitGame.module.css";

type TrailPoint = { x: number; y: number; at: number };
const names = { apple: "apple", orange: "orange", pear: "pear", berry: "strawberry", lemon: "lemon", bomb: "bomb", golden: "golden apple" };

function getReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function subscribeToMotion(onChange: () => void) {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

export default function FruitGame() {
  const [game, setGame] = useState(createGame);
  const gameRef = useRef<Game>(game);
  const boardRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef<number | null>(null);
  const pointsRef = useRef<TrailPoint[]>([]);
  const [trail, setTrail] = useState<TrailPoint[]>([]);
  const reducedMotion = useSyncExternalStore(subscribeToMotion, getReducedMotion, () => false);
  const best = useSyncExternalStore(subscribeToBestScore, getBestScore, () => 0);

  function publish(next: Game) {
    gameRef.current = next;
    setGame(next);
  }

  useEffect(() => {
    if (game.phase !== "playing") return;
    let frame: number;
    let previous: number | null = null;
    let lastPaint = 0;
    const animate = (now: number) => {
      const next = advanceGame(gameRef.current, previous === null ? 0 : now - previous, Math.random, reducedMotion);
      previous = now;
      gameRef.current = next;
      if (now - lastPaint >= 32 || next.phase === "finished") {
        setGame(next);
        pointsRef.current = pointsRef.current.filter((point) => now - point.at < 160);
        setTrail([...pointsRef.current]);
        lastPaint = now;
      }
      if (next.phase === "playing") frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    const pauseWhenHidden = () => {
      if (!document.hidden || gameRef.current.phase !== "playing") return;
      gameRef.current = { ...gameRef.current, phase: "paused" };
      setGame(gameRef.current);
      pointerRef.current = null;
      pointsRef.current = [];
      setTrail([]);
    };
    document.addEventListener("visibilitychange", pauseWhenHidden);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("visibilitychange", pauseWhenHidden);
    };
  }, [game.phase, reducedMotion]);

  function hit(id: number) {
    const next = sliceFruit(gameRef.current, id);
    if (next === gameRef.current) return;
    publish(next);
    saveBestScore(next.score);
  }

  function start() {
    pointsRef.current = [];
    setTrail([]);
    publish({ ...createGame(), phase: "playing" });
    boardRef.current?.focus({ preventScroll: true });
  }

  function pause() {
    if (gameRef.current.phase !== "playing") return;
    publish({ ...gameRef.current, phase: "paused" });
    pointerRef.current = null;
    pointsRef.current = [];
    setTrail([]);
  }

  function swipe(event: PointerEvent<HTMLDivElement>, begin = false) {
    if (gameRef.current.phase !== "playing") return;
    if (begin) {
      if (!event.isPrimary || event.button !== 0) return;
      pointerRef.current = event.pointerId;
      pointsRef.current = [];
      event.currentTarget.setPointerCapture(event.pointerId);
      event.currentTarget.focus({ preventScroll: true });
    }
    if (pointerRef.current !== event.pointerId) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const point = { x: event.clientX - rect.left, y: event.clientY - rect.top, at: event.timeStamp };
    const last = pointsRef.current.at(-1);
    const previous = last ? { x: last.x * rect.width / 100, y: last.y * rect.height / 100 } : point;
    const radius = Math.min(36, Math.max(24, rect.width * .043));
    for (const fruit of [...gameRef.current.fruits]) {
      if (segmentHitsCircle(previous, point, { x: fruit.x * rect.width / 100, y: fruit.y * rect.height / 100 }, radius)) hit(fruit.id);
    }
    pointsRef.current = [...pointsRef.current.slice(-9), { x: point.x / rect.width * 100, y: point.y / rect.height * 100, at: point.at }];
    setTrail([...pointsRef.current]);
  }

  const playing = game.phase === "playing";
  return (
    <section id="fruit-lab" className={styles.section} aria-labelledby="fruit-lab-heading">
      <div className={styles.heading}>
        <div><p className="eyebrow">A little screen break</p><h1 id="fruit-lab-heading">Fruit <span>Lab.</span></h1></div>
        <p>Precision, with a playful side.<br />Slice fruit. Dodge bombs. Chase your best.</p>
      </div>
      <div className={styles.game}>
        <div className={styles.toolbar}>
          <div className={styles.stats}>
            <div><span>Score</span><strong>{game.score.toLocaleString()}</strong></div>
            <div><span>Personal best</span><strong className={styles.best}>{best.toLocaleString()}</strong></div>
            <div><span>Time</span><strong>{Math.ceil(game.remaining / 1000)}<small>s</small></strong></div>
            <div><span>Strikes</span><strong className={styles.strikes} aria-label={`${game.strikes} of ${MAX_STRIKES} strikes`}>{game.strikes}<small>/{MAX_STRIKES}</small></strong></div>
          </div>
          <div className={styles.controls}>
            {playing ? <button onClick={pause}>Pause <span aria-hidden="true">Ⅱ</span></button>
              : game.phase === "paused" ? <button onClick={() => { publish({ ...gameRef.current, phase: "playing" }); boardRef.current?.focus(); }}>Resume <span aria-hidden="true">▷</span></button>
                : <span className={styles.roundLabel}>30-second rounds</span>}
          </div>
        </div>
        <div
          ref={boardRef}
          className={`${styles.board} ${playing ? styles.playing : ""}`}
          tabIndex={0}
          role="group"
          aria-label="Fruit slicing play area"
          aria-describedby="fruit-game-instructions"
          onPointerDown={(event) => swipe(event, true)}
          onPointerMove={(event) => swipe(event)}
          onPointerUp={() => { pointerRef.current = null; }}
          onPointerCancel={() => { pointerRef.current = null; pointsRef.current = []; setTrail([]); }}
          onLostPointerCapture={() => { pointerRef.current = null; }}
          onKeyDown={(event) => {
            if (event.key === "Escape") { event.preventDefault(); pause(); return; }
            if (/^[1-6]$/.test(event.key) && !event.repeat) {
              event.preventDefault();
              const fruit = gameRef.current.fruits.find((item) => item.lane === Number(event.key) - 1);
              if (fruit) hit(fruit.id);
            }
          }}
        >
          <div className={styles.boardLines} aria-hidden="true" />
          <span className={styles.cornerLabel} aria-hidden="true">FRUIT LAB / 01</span>
          {game.fruits.map((fruit) => (
            <button key={fruit.id} disabled={!playing} className={styles.fruit}
              style={{ left: `${fruit.x}%`, top: `${fruit.y}%`, "--turn": `${fruit.rotation}deg` } as CSSProperties}
              aria-label={fruit.kind === "bomb" ? `Bomb, avoid key ${fruit.lane + 1}. Slicing costs one strike.` : `Slice ${names[fruit.kind]}, key ${fruit.lane + 1}`}
              onClick={() => { hit(fruit.id); boardRef.current?.focus({ preventScroll: true }); }}>
              <FruitIcon kind={fruit.kind} /><span className={styles.keyHint} aria-hidden="true">{fruit.lane + 1}</span>
            </button>
          ))}
          {game.effects.map((effect) => (
            <div key={effect.id} className={styles.burst} style={{ left: `${effect.x}%`, top: `${effect.y}%` }} aria-hidden="true">
              {effect.kind === "bomb" ? <span className={styles.bombImpact}>✕</span> : <>
                <div className={styles.halfLeft}><FruitIcon kind={effect.kind} /></div>
                <div className={styles.halfRight}><FruitIcon kind={effect.kind} /></div>
              </>}
              <span className={styles.points}>{effect.kind === "bomb" ? "Strike!" : `+${effect.points}`}</span>
            </div>
          ))}
          <svg className={styles.trail} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <polyline points={trail.map((point) => `${point.x},${point.y}`).join(" ")} fill="none" stroke="#cceee4" strokeWidth="3" vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {playing && game.combo > 1 && <span className={styles.combo} aria-hidden="true">{game.combo}× combo</span>}
          {!playing && (
            <div className={styles.overlay}>
              <div className={styles.previewFruit} aria-hidden="true"><FruitIcon kind="orange" /><FruitIcon kind="berry" /><FruitIcon kind="bomb" /></div>
              <h3>{game.phase === "ready" ? "A slice of something fun." : game.phase === "paused" ? "Take a breather." : game.endReason === "strikes" ? "Three strikes. Try again?" : "Nicely sliced."}</h3>
              <p>{game.phase === "ready" ? "Swipe, slice, and chase your personal best." : game.phase === "paused" ? "Your timer is paused. Pick up where you left off." : `${game.sliced} fruit sliced · ${game.score.toLocaleString()} points · ${game.bombHits} bomb hits`}</p>
              {game.phase === "paused"
                ? <button className="button button-primary" onClick={() => { publish({ ...gameRef.current, phase: "playing" }); boardRef.current?.focus(); }}>Keep slicing <span aria-hidden="true">↗</span></button>
                : <button className="button button-primary" onClick={start}>{game.phase === "ready" ? "Let’s play" : "Play again"} <span aria-hidden="true">↗</span></button>}
              <span className={styles.overlayNote}>Bombs and missed fruit cost a strike. Three strikes ends the round.</span>
            </div>
          )}
        </div>
        <div className={styles.instructions} id="fruit-game-instructions">
          <span>Drag to slice · tap a fruit · or use keys <kbd>1</kbd>–<kbd>6</kbd>. <kbd>Esc</kbd> pauses.</span>
          <span>{reducedMotion ? "Reduced motion: fruit stays still for 4 seconds." : "Quick slices build combos up to 5×."}</span>
        </div>
      </div>
      <div className={styles.rules} aria-label="Game rules">
        <span><FruitIcon kind="apple" /> Fruit <strong>10 × combo</strong></span>
        <span><FruitIcon kind="golden" /> Golden apple <strong>25 × combo</strong></span>
        <span><FruitIcon kind="bomb" /> Bomb or missed fruit <strong>1 strike</strong></span>
      </div>
      <div className={styles.footnote}>
        <span>Personal best stays in this browser when storage is available.</span>
        <span role="status" aria-live="polite" aria-atomic="true">{game.phase === "finished" ? `Round complete. ${game.score} points. Personal best ${best}.` : game.phase === "paused" ? "Game paused." : game.phase === "playing" ? `Round in progress. ${game.strikes} of ${MAX_STRIKES} strikes. ${game.missed} missed fruit. ${game.bombHits} bomb hits.` : "Ready when you are."}</span>
      </div>
    </section>
  );
}
