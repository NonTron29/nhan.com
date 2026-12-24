import type { Metadata } from "next";
import FruitGame from "@/components/game/FruitGame";

export const metadata: Metadata = {
  title: "Fruit Lab",
  description: "An original fruit-slicing arcade game. Build combos, dodge bombs, and beat your personal best.",
};

export default function PlayPage() {
  return (
    <main id="main-content" tabIndex={-1} className="container">
      <FruitGame />
    </main>
  );
}
