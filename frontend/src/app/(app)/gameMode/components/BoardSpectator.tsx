'use client'
import Circle from "./Circle";
import { COL_COUNT, PLAYER_ONE_COLOR, PLAYER_TWO_COLOR } from "@/src/definitions/game";

type BoardSpectateProps = {
  board: number[][];
  win: number;
  currentPlayer: number;
  theme: string;
  p1Username: string;
  p2Username: string;
};

const themeBg = {
  themes: "/themes/home/images/board-background.jpg",
  themes_2: "/themes_2/home/images/board-background.jpg",
  themes_3: "/themes_3/home/images/board-background.jpg",
};

export default function BoardSpectate({
  board,
  win,
  currentPlayer,
  theme = "themes",
  p1Username,
  p2Username,
}: BoardSpectateProps) {

  const currentUsername = currentPlayer === 1 ? p1Username : p2Username;
  const winnerUsername = win === 1 ? p1Username : p2Username;

  const getColumnColors = (colIndex: number): string[] => {
    const colors: string[] = [];
    for (let row = 5; row >= 0; row--) {
      const cell = board[row][colIndex];
      if (cell === 0) {
        colors.push("bg-white");
      } else if (cell === 1) {
        colors.push(PLAYER_ONE_COLOR);
      } else {
        colors.push(PLAYER_TWO_COLOR);
      }
    }
    return colors;
  };

  return (
    <div className="flex flex-col items-center">
      <div className="mb-6 text-center">
        <p className="text-2xl font-bold text-white bg-black/50 px-6 py-3 rounded-lg">
          {win
            ? `Joueur ${winnerUsername} a gagné ! 🎉`
            : `Tour du joueur ${currentUsername} ${currentPlayer === 1 ? "(Rouge)" : "(Jaune)"}`}
        </p>
      </div>

      <div
        className="flex gap-4 bg-sky-950 p-8 border-2 border-sky-800 rounded-4xl shadow-2xl w-fit"
        style={{
          backgroundImage: `url('${themeBg[theme as keyof typeof themeBg] || themeBg.themes}')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          boxShadow:
            "0 30px 80px rgba(0, 0, 0, 0.9), 0 0 60px rgba(15, 118, 168, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.2), inset 0 -5px 20px rgba(0, 0, 0, 0.6)",
          transform: "perspective(1200px) rotateX(2deg) translateZ(20px)",
        }}
      >
        {Array.from({ length: COL_COUNT }).map((_, colIndex) => {
          const colors = getColumnColors(colIndex);
          return (
            <div key={colIndex} className="flex flex-col-reverse gap-4">
              {colors.map((color, circleIndex) => (
                <Circle key={circleIndex} color={color} />
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}
