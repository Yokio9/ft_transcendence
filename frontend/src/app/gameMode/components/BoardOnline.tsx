'use client'
import Circle from "./Circle"
import WinningModal from "./WinningModal";
import { useState, useEffect } from "react"
import { COL_COUNT } from "@/src/definitions/game";
import { useAudio } from "@/src/context/AudioContext";

type BoardProps = {
  board: number[][];
  win: number;
  playerNumber: number;
  currentPlayer: number;
  theme: string;
  onMove: (col: number) => void;
  showReplayModal?: boolean;
};

const themeBg = {
  themes: "/themes/home/images/board-background.jpg",
  themes_2: "/themes_2/home/images/board-background.jpg",
  themes_3: "/themes_3/home/images/board-background.jpg",
};

export default function BoardOnline({
  board,
  win,
  playerNumber,
  currentPlayer,
  theme = 'themes',
  onMove,
}: BoardProps) {
  const [modal, setModal] = useState(false);
  const { playSound } = useAudio();

  const handlePlayAgain = () => {
    // Pour le jeu en ligne, on recharge la page pour rejoindre la queue
    window.location.reload();
  };

  useEffect(() => {
    if (win) {
      setTimeout(() => {
        setModal(true);
      }, 100);
    }
  }, [win]);

  const handleColumnClick = (colIndex: number) => {
    if (win) return;

    // Vérifier si c'est le tour du joueur
    // Le board utilise 1 et 2 comme numéros de joueurs
    const canPlay = true; // Le backend vérifie déjà si c'est le bon tour

    if (!canPlay) {
      console.log("Ce n'est pas votre tour !");
      return;
    }

    playSound('click');
    onMove(colIndex);
  };

  // Convertir le board en couleurs pour l'affichage
  const getColumnColors = (colIndex: number): string[] => {
    const colors: string[] = [];
    for (let row = 5; row >= 0; row--) {
      const cell = board[row][colIndex];
      if (cell === 0) {
        colors.push('bg-white');
      } else if (cell === 1) {
        colors.push('bg-red-600');
      } else {
        colors.push('bg-yellow-400');
      }
    }
    return colors;
  };

  return (
    <div className="flex flex-col items-center">
      <WinningModal
        open={modal}
        setOpen={setModal}
        setGameId={handlePlayAgain}
        playerNumber={playerNumber}
        mode='online'
        winner={win}
      />

      <div className="mb-6 text-center justify-around flex flex-wrap">
        <p className="text-2xl font-bold text-white bg-black/50 px-6 py-3 rounded-lg">
          {win ? (
            `Joueur ${win} a gagné ! 🎉`
          ) : (
            `Tour du joueur ${currentPlayer} ${currentPlayer === 1 ? '(Rouge)' : '(Jaune)'}`
          )}
        </p>
        {playerNumber && (
          <p className="text-xl text-white bg-black/50 px-4 py-2 rounded-lg mt-2 ml-4">
            Vous êtes le joueur {playerNumber}
          </p>
        )}
      </div>

      <div
        className="flex gap-4 bg-sky-950 p-8 border-2 border-sky-800 rounded-4xl shadow-2xl w-fit"
        style={{
          backgroundImage: `url('${themeBg[theme as keyof typeof themeBg] || themeBg.themes}')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          boxShadow: '0 30px 80px rgba(0, 0, 0, 0.9), 0 0 60px rgba(15, 118, 168, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.2), inset 0 -5px 20px rgba(0, 0, 0, 0.6)',
          transform: 'perspective(1200px) rotateX(2deg) translateZ(20px)'
        }}
      >
        {Array.from({ length: COL_COUNT }).map((_, colIndex) => {
          const colors = getColumnColors(colIndex);
          return (
            <div
              key={colIndex}
              onClick={() => handleColumnClick(colIndex)}
              className="flex flex-col-reverse gap-4 cursor-pointer hover:opacity-80 transition-opacity"
            >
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
