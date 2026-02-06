'use client'
import { useEffect, useState, useRef } from "react";
import { useTheme } from "@/src/context/ThemeContext";
import { useAudio } from "@/src/context/AudioContext";
import { useSocket } from "@/src/context/SocketContext";
import Image from "next/image"
import VideoBackground from "../../../components/VideoBackground";
import BoardOnline from "../components/BoardOnline";
import ChatOnline from "../components/ChatOnline"


export default function Ligne () {
	const { theme } = useTheme();
	const { playSound } = useAudio();
	const socket = useSocket();

	const leaveTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  	const grid = Array.from({ length: 6 }, () => Array(7).fill(0));
	const [board, setBoard] = useState(grid);
	const [playerNumber, setPlayerNumber] = useState(1);
	const [currentPlayer, setCurrentPlayer] = useState(1); // Le joueur dont c'est le tour
	const [win, setWin] = useState(0);
	const [waiting, setWaiting] = useState(true);
	const [gameId, setGameId] = useState<string | null>(null);


  useEffect(() => {
	console.log('Ligne mount');

	if (leaveTimeoutRef.current) {
	  clearTimeout(leaveTimeoutRef.current);
	  leaveTimeoutRef.current = null;
	} else {
	  socket.emit('game:join-queue');
	}

	socket.connect();

	socket.on('connect_error', (error: Error) => {
	  console.error('Connection error:', error.message);
	  alert('Erreur de connexion au serveur. Veuillez réessayer.');
	  window.location.href = '/gameMode';
	});

	socket.on('game:matched', (data: { playerNumber: number; gameId: string }) => {
	  setPlayerNumber(data.playerNumber);
	  setGameId(data.gameId);
	  setCurrentPlayer(1); // Le joueur 1 commence toujours
	  setWaiting(false);
	  playSound('start');
	  socket.emit('chat:join', data.gameId);
	});

	socket.on('game:move', (data: { board: number[][]; currentPlayer: number }) => {
      setBoard(data.board);
      setCurrentPlayer(data.currentPlayer);
	});

	socket.on('game:winner', (data: { winner: number }) => {
	  setWin(data.winner);
	  if (data.winner === playerNumber) {
	  	playSound('win');
	  } else {
	  	playSound('lose');
	  }
	});

	socket.on('game:player_left', () => {
	  alert('Votre adversaire a quitté la partie.');
	  window.location.href = '/gameMode';
	});

	return () => {
	  console.log('UNMOUNT Ligne');
	  socket.off('connect_error');
	  socket.off('game:matched');
	  socket.off('game:move');
	  socket.off('game:winner');
	  socket.off('game:player_left');

	  leaveTimeoutRef.current = setTimeout(() => {
		socket.emit('game:leave-queue');
	  }, 200);
	};
  }, [playSound]);

  const handleMove = (col: number) => {
	if (waiting || win) return;
	socket.emit('game:make-move', { column: col });
  };

  if (waiting) {
	return (
		<>
			<VideoBackground src={`/${theme}/ligne/videos/background.mp4`}/>

			<div className="flex flex-col items-center justify-center h-screen gap-4">
				<Image
					src={`/${theme}/ligne/images/ligne.gif`}
					alt="ligne"
					width={400}
					height={400}
				/>

				<p className="text-black text-2xl">
					En attente d'un adversaire...
				</p>
		  	</div>
		</>
	)
  }
	return (
	  <>
		<VideoBackground src={`/${theme}/ligne/videos/background.mp4`}/>
		<div className="flex flex-wrap items-center content-center gap-10 mx-10 justify-center h-[80vh]">
			<BoardOnline
				board={board}
				win={win}
				playerNumber={playerNumber}
				currentPlayer={currentPlayer}
				theme={theme}
				onMove={handleMove}
			/>
			<ChatOnline
				gameId={gameId}
				playerNumber={playerNumber}
			/>
		</div>
	  </>
	);

  }