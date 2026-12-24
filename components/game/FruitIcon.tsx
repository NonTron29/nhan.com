import type { FruitType } from "./fruit-game";

export default function FruitIcon({ kind }: { kind: FruitType }) {
  return (
    <svg viewBox="0 0 80 88" fill="none" aria-hidden="true" focusable="false">
      {kind === "bomb" && <>
        <path d="M43 20Q55 20 53 10Q52 4 62 6" stroke="#d9c29b" strokeWidth="4" strokeLinecap="round" />
        <path d="M64 1V11M59 6H69" stroke="#f3c27c" strokeWidth="3" strokeLinecap="round" />
        <rect x="32" y="18" width="20" height="10" rx="3" fill="#96a3b4" />
        <circle cx="41" cy="51" r="30" fill="#344456" stroke="#b4c0ce" strokeWidth="2" />
        <path d="M24 37Q20 43 21 48" stroke="#8a9cad" strokeWidth="5" strokeLinecap="round" />
        <path d="M34 45L48 59M48 45L34 59" stroke="#ffc1aa" strokeWidth="5" strokeLinecap="round" />
      </>}
      {kind === "golden" && <>
        <path d="M40 23C16 8 3 32 14 59C21 78 28 83 40 77C53 83 60 77 67 58C78 31 64 8 40 23Z" fill="#e5b657" stroke="#fff0aa" strokeWidth="3" />
        <path d="M40 23Q36 11 43 5" stroke="#c5d597" strokeWidth="5" strokeLinecap="round" />
        <path d="M42 16Q51 1 64 9Q59 23 42 16Z" fill="#91c8a6" />
        <path d="M40 34L44 44L55 45L47 53L49 65L40 59L30 65L32 53L24 45L36 44Z" fill="#fff2c2" />
      </>}
      {kind === "apple" && <>
        <path d="M40 23C16 8 3 32 14 59C21 78 28 83 40 77C53 83 60 77 67 58C78 31 64 8 40 23Z" fill="#ed8b9d" stroke="#ffd4dc" strokeWidth="2" />
        <path d="M40 23Q36 11 43 5" stroke="#b9d4a2" strokeWidth="5" strokeLinecap="round" />
        <path d="M42 16Q51 1 64 9Q59 23 42 16Z" fill="#94ceb3" />
        <path d="M22 31Q16 38 19 48" stroke="#ffe3e8" strokeWidth="5" strokeLinecap="round" />
      </>}
      {kind === "orange" && <>
        <circle cx="40" cy="47" r="33" fill="#f2b35c" stroke="#ffe0a8" strokeWidth="2" />
        <path d="M40 15Q40 6 46 3" stroke="#a7ca95" strokeWidth="4" strokeLinecap="round" />
        <path d="M43 13Q54 0 67 10Q60 23 43 13Z" fill="#8bc5a3" />
        <path d="M19 35Q22 26 30 24" stroke="#ffe8bd" strokeWidth="5" strokeLinecap="round" />
        <circle cx="52" cy="55" r="2" fill="#ce8c3a" /><circle cx="59" cy="42" r="2" fill="#ce8c3a" />
      </>}
      {kind === "pear" && <>
        <path d="M40 17C24 17 32 33 19 47C-1 73 21 85 40 81C60 85 80 70 61 47C48 32 55 17 40 17Z" fill="#b6d581" stroke="#e0edb8" strokeWidth="2" />
        <path d="M40 18Q37 8 43 3" stroke="#a1b68c" strokeWidth="4" strokeLinecap="round" />
        <path d="M42 13Q51 1 65 10Q56 22 42 13Z" fill="#82bd99" />
        <path d="M22 57Q15 65 23 71" stroke="#eaf4cd" strokeWidth="5" strokeLinecap="round" />
      </>}
      {kind === "berry" && <>
        <path d="M40 22C-5 0 3 44 29 75Q40 88 51 75C78 42 85 0 40 22Z" fill="#f292a1" stroke="#ffc4cd" strokeWidth="2" />
        <path d="M14 22L29 9L40 18L53 7L66 23L49 29L40 23L29 30Z" fill="#93cfa7" />
        <path d="M22 36L24 40M39 35L41 39M58 36L56 40M31 52L33 56M49 51L47 55M39 67L41 71" stroke="#ffedbd" strokeWidth="3" strokeLinecap="round" />
      </>}
      {kind === "lemon" && <>
        <path d="M10 60C-5 40 14 13 41 19C55 10 73 25 72 42C85 63 64 85 41 77C24 87 8 76 10 60Z" fill="#ecdb78" stroke="#fff0b0" strokeWidth="2" />
        <path d="M24 34Q31 26 42 28" stroke="#fff5c4" strokeWidth="5" strokeLinecap="round" />
        <path d="M50 19Q56 1 72 9Q68 26 50 19Z" fill="#8fbd9b" />
      </>}
    </svg>
  );
}
