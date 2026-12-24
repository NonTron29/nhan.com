import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const directory = path.dirname(fileURLToPath(import.meta.url));

// Exercise the real TypeScript modules using the project's existing compiler.
function load(name, globals = {}) {
  const file = path.join(directory, '../components/game', name);
  const code = ts.transpileModule(fs.readFileSync(file, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  const exports = {};
  vm.runInNewContext(code, { exports, Event, ...globals });
  return exports;
}
const { createGame, advanceGame, sliceFruit, segmentHitsCircle } = load('fruit-game.ts');
const random = () => 0.5;
const playing = () => ({ ...createGame(), phase: 'playing' });
const withFruit = (game, id) => ({ ...game, fruits: [{
  id, lane: 0, kind: 'apple', x: 50, y: 50, vx: 0, vy: -100, rotation: 0,
}] });

test('only playing rounds advance; time ends at zero with no active fruit', () => {
  const idle = createGame();
  assert.strictEqual(advanceGame(idle, 1000, random), idle);
  const paused = { ...playing(), phase: 'paused' };
  assert.strictEqual(advanceGame(paused, 5000, random), paused);
  const done = advanceGame({ ...playing(), spawnIn: Infinity }, 35_000, random);
  assert.equal(done.remaining, 0);
  assert.equal(done.phase, 'finished');
  assert.equal(done.fruits.length, 0);
  assert.strictEqual(sliceFruit(done, 1), done);
});

test('fruit rises into view, falls out, and each lane contains at most one fruit', () => {
  let game = advanceGame(playing(), 1, random);
  const id = game.fruits[0].id;
  game = advanceGame(game, 1000, random);
  const fruit = game.fruits.find((item) => item.id === id);
  assert(fruit.y > 0 && fruit.y < 100);
  game = advanceGame(game, 3000, random);
  assert(!game.fruits.some((item) => item.id === id));
  assert.equal(new Set(game.fruits.map((item) => item.lane)).size, game.fruits.length);
  assert(game.fruits.every((item) => item.x > 0 && item.x < 100));
});

test('combos increase points up to 5x and slicing an already removed fruit does nothing', () => {
  let game = playing();
  for (let id = 1; id <= 6; id++) {
    game = sliceFruit(withFruit(game, id), id);
    assert.strictEqual(sliceFruit(game, id), game);
  }
  assert.equal(game.score, 200);
  assert.equal(game.combo, 5);
  assert.equal(game.sliced, 6);
  game = advanceGame(game, 801, random);
  assert.equal(game.combo, 0);
  game = sliceFruit(withFruit(game, 99), 99);
  assert.equal(game.score, 210);
  assert.equal(game.combo, 1);
});

test('off-screen fruit cannot be scored and finished rounds ignore hits', () => {
  const game = withFruit(playing(), 1);
  game.fruits[0].y = 110;
  assert.strictEqual(sliceFruit(game, 1), game);
  assert.strictEqual(sliceFruit({ ...game, phase: 'paused' }, 1).phase, 'paused');
});

test('swipe collision detects fast segments, misses, and taps', () => {
  assert(segmentHitsCircle({ x: 0, y: 50 }, { x: 100, y: 50 }, { x: 50, y: 50 }, 10));
  assert(!segmentHitsCircle({ x: 0, y: 20 }, { x: 100, y: 20 }, { x: 50, y: 50 }, 10));
  assert(segmentHitsCircle({ x: 50, y: 50 }, { x: 50, y: 50 }, { x: 50, y: 50 }, 10));
  assert(!segmentHitsCircle({ x: 10, y: 10 }, { x: 10, y: 10 }, { x: 50, y: 50 }, 10));
});

test('reduced-motion mode keeps fruit stationary while the timer progresses', () => {
  let game = advanceGame(playing(), 1, random, true);
  const first = game.fruits[0];
  game = advanceGame(game, 1000, random, true);
  const fruit = game.fruits.find((item) => item.id === first.id);
  assert.equal(first.x, fruit.x);
  assert.equal(first.y, fruit.y);
  assert.equal(fruit.rotation, 0);
  assert.equal(game.remaining, 28_999);
  assert(sliceFruit(game, fruit.id).score > 0);
});

test('slice effects expire, and slicing never mutates the previous state', () => {
  const original = withFruit(playing(), 1);
  const next = sliceFruit(original, 1);
  assert.equal(original.score, 0);
  assert.equal(original.fruits.length, 1);
  assert.equal(next.effects.length, 1);
  assert.equal(advanceGame(next, 601, random).effects.length, 0);
});

function storageContext() {
  const values = new Map();
  const window = new EventTarget();
  window.localStorage = { getItem: (key) => values.get(key) ?? null, setItem: (key, value) => values.set(key, value) };
  return { values, window, store: load('best-score.ts', { window }) };
}

test('best score persists, never decreases, and survives a fresh module load', () => {
  const { store, window, values } = storageContext();
  store.saveBestScore(100);
  store.saveBestScore(20);
  assert.equal(store.getBestScore(), 100);
  assert.equal(values.get(store.BEST_SCORE_KEY), '100');
  const reloaded = load('best-score.ts', { window });
  assert.equal(reloaded.getBestScore(), 100);
  store.saveBestScore(NaN);
  store.saveBestScore(Infinity);
  assert.equal(store.getBestScore(), 100);
});

test('corrupt and blocked storage do not break scoring', () => {
  const { store, values, window } = storageContext();
  values.set(store.BEST_SCORE_KEY, 'not-a-score');
  assert.equal(store.getBestScore(), 0);
  window.localStorage = { getItem() { throw Error('blocked'); }, setItem() { throw Error('blocked'); } };
  store.saveBestScore(60);
  assert.equal(store.getBestScore(), 60);
});

test('record subscribers receive updates and can unsubscribe cleanly', () => {
  const { store } = storageContext();
  let changes = 0;
  const cleanup = store.subscribeToBestScore(() => changes++);
  store.saveBestScore(10);
  assert.equal(changes, 1);
  cleanup();
  store.saveBestScore(20);
  assert.equal(changes, 1);
});


test('bombs cost one strike, reset combos, and never award fruit points', () => {
  const game = withFruit({ ...playing(), score: 50, combo: 3 }, 1);
  game.fruits[0].kind = 'bomb';
  const next = sliceFruit(game, 1);
  assert.equal(next.strikes, 1);
  assert.equal(next.bombHits, 1);
  assert.equal(next.score, 50);
  assert.equal(next.sliced, 0);
  assert.equal(next.combo, 0);
  assert.equal(next.effects[0].kind, 'bomb');
  assert.strictEqual(sliceFruit(next, 1), next);
});

test('the third bomb strike ends the round and blocks further scoring', () => {
  const game = withFruit({ ...playing(), strikes: 2 }, 1);
  game.fruits[0].kind = 'bomb';
  const done = sliceFruit(game, 1);
  assert.equal(done.phase, 'finished');
  assert.equal(done.endReason, 'strikes');
  assert.equal(done.strikes, 3);
  assert.equal(done.fruits.length, 0);
  assert.strictEqual(sliceFruit(done, 1), done);
});

test('missing fruit costs a strike once, but avoiding a bomb is safe', () => {
  for (const kind of ['apple', 'golden', 'bomb']) {
    const game = withFruit({ ...playing(), spawnIn: Infinity }, 1);
    Object.assign(game.fruits[0], { kind, y: 117, vy: 20 });
    const next = advanceGame(game, 1, random);
    const expected = kind === 'bomb' ? 0 : 1;
    assert.equal(next.missed, expected);
    assert.equal(next.strikes, expected);
    assert.equal(advanceGame(next, 1, random).strikes, expected);
  }
});

test('three simultaneous misses end the round without exceeding three strikes', () => {
  const game = withFruit({ ...playing(), spawnIn: Infinity }, 1);
  game.fruits = [1, 2, 3, 4].map(id => ({ ...game.fruits[0], id, y: 117, vy: 20 }));
  const next = advanceGame(game, 100, random);
  assert.equal(next.strikes, 3);
  assert.equal(next.phase, 'finished');
  assert.equal(next.endReason, 'strikes');
  assert(next.remaining > 0);
});

test('golden apples award 25 points multiplied by the current combo', () => {
  const game = withFruit(playing(), 1);
  game.fruits[0].kind = 'golden';
  let next = sliceFruit(game, 1);
  assert.equal(next.score, 25);
  next = withFruit(next, 2);
  next.fruits[0].kind = 'golden';
  assert.equal(sliceFruit(next, 2).score, 75);
});

test('spawning can produce bombs and golden apples; spawn rate increases over time', () => {
  assert.equal(advanceGame(playing(), 1, () => 0).fruits[0].kind, 'bomb');
  assert.equal(advanceGame(playing(), 1, () => .2).fruits[0].kind, 'golden');
  const first = advanceGame(playing(), 1, random);
  const later = advanceGame({ ...playing(), remaining: 10_000 }, 1, random);
  assert(later.spawnIn < first.spawnIn);
});

test('stationary bombs expire safely instead of filling every reduced-motion slot', () => {
  let game = advanceGame(playing(), 1, () => 0, true);
  const id = game.fruits[0].id;
  game = advanceGame(game, 2300, () => 0, true);
  assert(!game.fruits.some(fruit => fruit.id === id));
  assert.equal(game.strikes, 0);
  assert.equal(game.phase, 'playing');
});
