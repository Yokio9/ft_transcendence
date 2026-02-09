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
  const [board, setBoard] = useState(grid);
  const [currentPlayer, setCurrentPlayer] = useState(1);
  const [win, setWin] = useState(0);
  const [connected, setConnected] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {

	if (!socket.connected)
		socket.connect();

	socket.emit('game:spectate', { gameId });

	socket.on('game:spectate-start', (data: { board: number[][]; currentPlayer: number }) => {
      setBoard(data.board);
      setCurrentPlayer(data.currentPlayer);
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

}