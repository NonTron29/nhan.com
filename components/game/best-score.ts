export const BEST_SCORE_KEY = "nhan-portfolio:fruit-lab-best";
const CHANGE_EVENT = "fruit-lab-best-changed";
let memoryBest = 0;

export function getBestScore(): number {
  try {
    const saved = Number(window.localStorage.getItem(BEST_SCORE_KEY));
    return Math.max(memoryBest, Number.isSafeInteger(saved) && saved >= 0 ? saved : 0);
  } catch {
    return memoryBest;
  }
}

export function saveBestScore(score: number) {
  if (!Number.isSafeInteger(score) || score <= getBestScore()) return;
  memoryBest = score;
  try {
    window.localStorage.setItem(BEST_SCORE_KEY, String(score));
  } catch {
    // Gameplay and the in-memory record still work when storage is blocked.
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function subscribeToBestScore(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}
