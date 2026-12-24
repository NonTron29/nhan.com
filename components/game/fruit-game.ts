export const ROUND_MS = 30_000;
export const FRUIT_TYPES = ["apple", "orange", "pear", "berry", "lemon"] as const;
export type FruitType = (typeof FRUIT_TYPES)[number] | "bomb" | "golden";
export const MAX_STRIKES = 3;
export type Fruit = {
  id: number;
  lane: number;
  kind: FruitType;
  x: number;
  y: number;
  vx: number;
  vy: number;
  rotation: number;
  age: number;
};
export type SliceEffect = {
  id: number;
  kind: FruitType;
  x: number;
  y: number;
  points: number;
  age: number;
};
export type Game = {
  phase: "ready" | "playing" | "paused" | "finished";
  remaining: number;
  score: number;
  sliced: number;
  strikes: number;
  missed: number;
  bombHits: number;
  endReason: "time" | "strikes" | null;
  combo: number;
  sinceSlice: number;
  spawnIn: number;
  nextId: number;
  fruits: Fruit[];
  effects: SliceEffect[];
};

export function createGame(): Game {
  return {
    phase: "ready", remaining: ROUND_MS, score: 0, sliced: 0,
    combo: 0, sinceSlice: Infinity, spawnIn: 0, nextId: 1,
    strikes: 0, missed: 0, bombHits: 0, endReason: null,
    fruits: [], effects: [],
  };
}

/** Positions use percentages, keeping the simulation independent of screen size. */
export function advanceGame(game: Game, milliseconds: number, random = Math.random, stationary = false): Game {
  if (game.phase !== "playing" || milliseconds <= 0) return game;
  const elapsed = Math.min(milliseconds, game.remaining);
  const next: Game = {
    ...game,
    remaining: game.remaining,
    sinceSlice: game.sinceSlice + elapsed,
    effects: game.effects.map((effect) => ({ ...effect, age: effect.age + elapsed }))
      .filter((effect) => effect.age < 600),
    fruits: game.fruits.map((fruit) => ({ ...fruit })),
  };
  // Small physics steps avoid tunneling during a slow frame.
  let pending = elapsed;
  while (pending > 0) {
    const step = Math.min(32, pending);
    const seconds = step / 1000;
    next.remaining = Math.max(0, next.remaining - step);
    const moved = next.fruits.map((fruit) => stationary ? {
      ...fruit, x: 11 + fruit.lane * 15.6, y: 34 + (fruit.lane % 2) * 26,
      rotation: 0, vy: 0, age: (fruit.age ?? 0) + step,
    } : ({
      ...fruit,
      x: fruit.x + fruit.vx * seconds,
      y: fruit.y + fruit.vy * seconds + 48 * seconds * seconds,
      vy: fruit.vy + 96 * seconds,
      rotation: fruit.rotation + seconds * 35,
      age: (fruit.age ?? 0) + step,
    }));
    const expired = (fruit: Fruit) => stationary
      ? fruit.age >= (fruit.kind === "bomb" ? 2200 : 4000)
      : fruit.y >= 116 && fruit.vy >= 0;
    const missed = moved.filter((fruit) => expired(fruit) && fruit.kind !== "bomb").length;
    next.fruits = moved.filter((fruit) => !expired(fruit));
    if (missed) {
      next.missed += missed;
      next.strikes = Math.min(MAX_STRIKES, next.strikes + missed);
      next.combo = 0;
      next.sinceSlice = Infinity;
    }
    if (next.strikes >= MAX_STRIKES) break;
    next.spawnIn -= step;
    if (next.spawnIn <= 0) {
      const occupied = new Set(next.fruits.map((fruit) => fruit.lane));
      const free = [0, 1, 2, 3, 4, 5].filter((lane) => !occupied.has(lane));
      if (free.length) {
        const lane = free[Math.floor(random() * free.length)];
        const roll = random();
        const kind: FruitType = roll < 0.16 ? "bomb" : roll < 0.24 ? "golden"
          : FRUIT_TYPES[Math.floor(random() * FRUIT_TYPES.length)];
        next.fruits.push({
          id: next.nextId++, lane, kind, age: 0,
          x: 11 + lane * 15.6, y: stationary ? 34 + (lane % 2) * 26 : 110,
          vx: (random() - 0.5) * 3,
          vy: -112 - random() * 18,
          rotation: (random() - 0.5) * 35,
        });
      }
      const difficulty = 1 - next.remaining / ROUND_MS;
      next.spawnIn = 620 - difficulty * 280 + random() * 140;
    }
    pending -= step;
  }
  if (next.sinceSlice > 800) next.combo = 0;
  if (next.remaining === 0 || next.strikes >= MAX_STRIKES) {
    next.endReason = next.strikes >= MAX_STRIKES ? "strikes" : "time";
    next.phase = "finished";
    next.fruits = [];
    next.effects = [];
  }
  return next;
}

export function sliceFruit(game: Game, id: number): Game {
  if (game.phase !== "playing") return game;
  const fruit = game.fruits.find((item) => item.id === id);
  if (!fruit || fruit.y < 0 || fruit.y > 103) return game;
  if (fruit.kind === "bomb") {
    const strikes = Math.min(MAX_STRIKES, game.strikes + 1);
    const finished = strikes >= MAX_STRIKES;
    return {
      ...game, strikes, bombHits: game.bombHits + 1, combo: 0, sinceSlice: Infinity,
      phase: finished ? "finished" : "playing", endReason: finished ? "strikes" : null,
      fruits: finished ? [] : game.fruits.filter((item) => item.id !== id),
      effects: finished ? [] : [...game.effects, {
        id, kind: "bomb", x: fruit.x, y: fruit.y, points: 0, age: 0,
      }],
    };
  }
  const combo = game.sinceSlice <= 800 ? Math.min(game.combo + 1, 5) : 1;
  const points = (fruit.kind === "golden" ? 25 : 10) * combo;
  return {
    ...game, score: game.score + points, sliced: game.sliced + 1,
    combo, sinceSlice: 0,
    fruits: game.fruits.filter((item) => item.id !== id),
    effects: [...game.effects, {
      id, kind: fruit.kind, x: fruit.x, y: fruit.y, points, age: 0,
    }],
  };
}

/** Test the whole swipe segment, so fast swipes still hit a fruit. */
export function segmentHitsCircle(
  start: { x: number; y: number }, end: { x: number; y: number },
  center: { x: number; y: number }, radius: number,
): boolean {
  const dx = end.x - start.x;
  const dy = end.y - start.y;
  const length = dx * dx + dy * dy;
  const t = length ? Math.max(0, Math.min(1,
    ((center.x - start.x) * dx + (center.y - start.y) * dy) / length)) : 0;
  return Math.hypot(start.x + t * dx - center.x, start.y + t * dy - center.y) <= radius;
}
