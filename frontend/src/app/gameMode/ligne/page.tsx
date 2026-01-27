'use client'
import { useEffect, useState } from "react";
import { useTheme } from "@/src/context/ThemeContext";
import Image from "next/image"
import VideoBackground from "../../../components/VideoBackground";
import BoardOnline from "../components/BoardOnline";
import { connectSocket, disconnectSocket, getSocket } from "../../../lib/socket";
import ChatOnline from "../components/ChatOnline"


export default function Ligne () {
	const { theme } = useTheme();

  	const grid = Array.from({ length: 6 }, () => Array(7).fill(0));
	const [board, setBoard] = useState(grid);
	const [playerNumber, setPlayerNumber] = useState(1);
	const [currentPlayer, setCurrentPlayer] = useState(1); // Le joueur dont c'est le tour
	const [win, setWin] = useState(0);
	const [waiting, setWaiting] = useState(true);

	const [gameId, setGameId] = useState<string | null>(null);
	//const [playerId] = useState(`Joueur ${playerNumber}`);
	const [chatMessages, setChatMessages] = useState<{from: string, message: string}[]>([]);
	const [chatInput, setChatInput] = useState('');
	const [isTyping, setIsTyping] = useState(false);
	

  useEffect(() => {
	// TODO: Recup le vrai token JWT
	const token = localStorage.getItem('jwt_token') || 'fake-token-for-testing';
	
	const socket = connectSocket(token);

	socket.on('connect_error', (error) => {
	  console.error('Connection error:', error.message);
	  alert('Erreur de connexion au serveur. Veuillez réessayer.');
	  window.location.href = '/gameMode';
	});

	socket.on('connect', () => {
	  console.log('Connected to server');
	  socket.emit('game:join-queue');
	});

	socket.on('game:matched', (data) => {
	  setPlayerNumber(data.playerNumber);
	  setGameId(data.gameId); // Capture la gameId pour le chat
	  setCurrentPlayer(1); // Le joueur 1 commence toujours
	  setWaiting(false);
	  socket.emit('chat:join', data.gameId);
	});

	socket.on('game:move', (data) => {
	  const newBoard = [...data.board].reverse();
	  setBoard(newBoard);
	  setCurrentPlayer(data.currentPlayer); // Mettre à jour le tour actuel
	});

	socket.on('game:winner', (data) => {
	  setWin(data.winner);
	});

	socket.on('chat:message', (data: {from: string, message: string}) => {
      setChatMessages(prev => [...prev, data]);
    });

    socket.on('chat:typing', (data) => {
      setIsTyping(data.isTyping);
    });

	socket.on('game:player_left', () => {
	  alert('Votre adversaire a quitté la partie.');
	  window.location.href = '/gameMode';
	});

	return () => {
	  socket.off();
	  disconnectSocket();
	};
  }, []);

  const handleMove = (col: number) => {
	if (waiting || win) return;
	
	const socket = getSocket();
	socket.emit('game:make-move', { column: col });
  };

  const sendMessage = (message: string) => {
    if (!message.trim() || !gameId) return;
    const socket = getSocket();
    socket.emit('chat:message', { gameId, message: message, from: `Joueur ${playerNumber}` });
  };

  const handleTyping = (typing: boolean) => {
    if (!gameId) return;
    const socket = getSocket();
    socket.emit('chat:typing', { gameId, isTyping: typing });
  };

  useEffect(() => {
	if (win) {
	  setTimeout(() => {
		alert(`Player ${win} won!`);
	  }, 100);
	}
  }, [win]);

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