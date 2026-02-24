'use client'
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useTheme } from "@/src/context/ThemeContext";
import { useAudio } from '@/src/context/AudioContext';
import { useSocket } from "@/src/context/SocketContext"
import VideoBackground from "../../../../../components/VideoBackground";
import BoardSpectate from "../../components/BoardSpectator";
import { getSocket } from "../../../../../lib/socket";

export default function SpectatePage() {
  const { theme } = useTheme();
  const { playSound } = useAudio();
  const params = useParams();
  const router = useRouter();
  const socket = useSocket();

  const gameId = params.gameId as string;

  const grid = Array.from({ length: 6 }, () => Array(7).fill(0));
  const [p1Username, setP1Username] = useState("Joueur 1");
  const [p2Username, setP2Username] = useState("Joueur 2");
  const [board, setBoard] = useState(grid);
  const [currentPlayer, setCurrentPlayer] = useState(1);
  const [win, setWin] = useState(0);
  const [connected, setConnected] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {

	if (!socket.connected)
		socket.connect();

	socket.emit('game:spectate', { gameId });

	socket.on('game:spectate-start', (data: { board: number[][]; currentPlayer: number; p1Username: string; p2Username: string }) => {
      setBoard(data.board);
      setCurrentPlayer(data.currentPlayer);
      setP1Username(data.p1Username);
      setP2Username(data.p2Username);
      setConnected(true);
    });

	socket.on('game:move', (data: { board: number[][]; currentPlayer: number }) => {
      setBoard(data.board);
      setCurrentPlayer(data.currentPlayer);
    });

	socket.on('game:winner', (data: { winner: number }) => {
      setWin(data.winner);
    });

	socket.on('game:spectate-error', (data: { message: string }) => {
      setError(data.message);
    });

	socket.on('game:player_left', () => {
      setError("Un joueur a quitté la partie.");
    });

	return () => {
      socket.off('game:spectate-start');
      socket.off('game:move');
      socket.off('game:winner');
      socket.off('game:spectate-error');
      socket.off('game:player_left');
    };

  }, [gameId, playSound]);

  const handleBack = () => {
    router.push('/gameMode/spectateur');
  };

  if (error) {
    return (
      <>
        <VideoBackground src={`/${theme}/ligne/videos/background.mp4`} />
        <div className="flex flex-col items-center justify-center h-[73vh] gap-4">
          <p className="text-white text-2xl bg-red-600/80 px-6 py-3 rounded-lg">
            {error}
          </p>
          <button
            onClick={handleBack}
            className="border-2 border-gray-200 bg-white rounded-xl text-lg py-3 px-8 whitespace-nowrap text-center shadow-lg cursor-pointer outline-yellow-200 hover:outline-2"
          >
            Retour à la liste
          </button>
        </div>
      </>
    );
  }

  if (!connected) {
    return (
      <>
        <VideoBackground src={`/${theme}/ligne/videos/background.mp4`} />
        <div className="flex flex-col items-center justify-center h-[73vh] gap-4">
          <p className="text-white text-2xl">Connexion à la partie...</p>
        </div>
      </>
    );
  }

  return (
    <>
      <VideoBackground src={`/${theme}/ligne/videos/background.mp4`} />
      <div className="flex flex-col items-center justify-center h-[73vh] gap-6">
        <h1 className="text-2xl font-bold text-white bg-black/50 px-6 py-3 rounded-lg">
          Mode Spectateur
        </h1>

        <BoardSpectate
          board={board}
          win={win}
          currentPlayer={currentPlayer}
          theme={theme}
		  p1Username={p1Username}
		  p2Username={p2Username}
        />

        <button
          onClick={handleBack}
          className="border-2 border-gray-200 bg-white rounded-xl text-lg py-3 px-8 whitespace-nowrap text-center shadow-lg cursor-pointer outline-yellow-200 hover:outline-2"
        >
          Retour à la liste
        </button>
      </div>
    </>
  );

}