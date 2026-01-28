'use client'
import { useEffect, useState } from "react";
import { useTheme } from "@/src/context/ThemeContext";
import Image from "next/image"
import VideoBackground from "../../../components/VideoBackground";
import BoardOnline from "../components/BoardOnline";
import { connectSocket, disconnectSocket, getSocket } from "../../../lib/socket";
import ChatOnline from "../components/ChatOnline"


export default function Tournois () {
	const { theme } = useTheme();

  	const grid = Array.from({ length: 6 }, () => Array(7).fill(0));
	const [board, setBoard] = useState(grid);
	const [playerNumber, setPlayerNumber] = useState(1);
	const [currentPlayer, setCurrentPlayer] = useState(1);
	const [win, setWin] = useState(0);
	const [waiting, setWaiting] = useState(true);

	const [gameId, setGameId] = useState<string | null>(null);
	const [matchId, setMatchId] = useState<string | null>(null);
	const [playerId] = useState(`Joueur ${playerNumber}`);
	const [chatMessages, setChatMessages] = useState<{from: string, message: string}[]>([]);
	const [chatInput, setChatInput] = useState('');
	const [isTyping, setIsTyping] = useState(false);
	

  useEffect(() => {
	const token = localStorage.getItem('jwt_token') || 'fake-token-for-testing';
	const socket = connectSocket(token);

	socket.on("tournament:waiting", ({ queueLength }) => {
		console.log(`En attente de joueurs... (${queueLength}/4)`);
	});

  	socket.emit('tournament:join', { userId: playerId });

	socket.on('tournament:started', ({ tournamentId, players, currentTurn }) => {
		setGameId(tournamentId);
		setWaiting(false);
		setBoard(grid);
		setCurrentPlayer(currentTurn);
		console.log('Tournoi démarré avec joueurs:', players);
	});

	socket.on("tournament:match", ({ tournamentId, matchId, opponent }) => {
		setGameId(tournamentId);
		setMatchId(matchId);
		setWaiting(false);
		setBoard(grid);
		setCurrentPlayer(1);
		console.log('Demi-finale commencée contre:', opponent);
	});

	socket.on("game:move", ({ board, currentPlayer }) => {
		const newBoard = [...board].reverse();
		setBoard(board);
		setCurrentPlayer(currentPlayer);
	});

	socket.on("game:winner", ({ winner }) => {
		setWin(winner);
		// show modal / alert si besoin
	});

	socket.on("tournament:final", ({ tournamentId, matchId, opponent }) => {
		setGameId(tournamentId);
		setMatchId(matchId);
		setWaiting(false);
		setBoard(grid);
		setCurrentPlayer(1);
		console.log('Finale commencée contre:', opponent);
	});

	socket.on('tournament:finished', ({ tournamentId, winnerUserId }) => {
		if (gameId === tournamentId) {
			alert(`Le tournoi est terminé ! Le gagnant est ${winnerUserId}`);
			setWaiting(true);
			setGameId(null);
			setBoard(grid);
		}
  	});

	socket.on('chat:message', (data: {from: string, message: string}) => {
      setChatMessages(prev => [...prev, data]);
    });

    socket.on('chat:typing', (data) => {
      setIsTyping(data.isTyping);
    });

	socket.on('game:player_left', () => {
		alert('Votre adversaire a quitté la partie.');
		setWaiting(true);
		setBoard(grid);
		setGameId(null);
	});

	return () => {
	  socket.emit('tournament:leave');
	  socket.off();
	  disconnectSocket();
	};
  }, []);

	const handleMove = (col: number) => {
		if (waiting || win || !gameId) return;
		
		const socket = getSocket();
		socket.emit('tournament:make-move', { tournamentId: gameId, matchId, column: col, playerId });
	};

	const sendMessage = (message: string) => {
	  if (!message.trim() || !gameId) return;
	    const socket = getSocket();
	    socket.emit('chat:message', { gameId, message, from: playerId });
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
			<VideoBackground src={`/${theme}/tournois/videos/background.mp4`}/>

			<div className="flex flex-col items-center justify-center h-screen gap-4">
				<Image
					src={`/${theme}/tournois/images/tournois.jpg`}
					alt="Tournois"
					width={800}
					height={600}
				/>

				<p className="text-black text-2xl">
					En attente d'adversaires...
				</p>
			</div>
		</>
	)
  }
	return (
	  <>
		<VideoBackground src={`/${theme}/tournois/videos/background.mp4`}/>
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