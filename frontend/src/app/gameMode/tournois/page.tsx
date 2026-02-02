'use client';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import { useTheme } from '@/src/context/ThemeContext';
import VideoBackground from '../../../components/VideoBackground';
import BoardOnline from '../components/BoardOnline';
import ChatOnline from '../components/ChatOnline';
import { connectSocket, disconnectSocket, getSocket } from '../../../lib/socket';


export default function Tournois () {
	const { theme } = useTheme();

  	const createBoard = Array.from({ length: 6 }, () => Array(7).fill(0));
	const [board, setBoard] = useState(createBoard);
	const [playerNumber, setPlayerNumber] = useState(1);
	const [currentPlayer, setCurrentPlayer] = useState(1);
	const [win, setWin] = useState(0);
	const [waiting, setWaiting] = useState(true);
	const [waitingForFinal, setWaitingForFinal] = useState(false);
	const [tournamentFinishedWinner, setTournamentFinishedWinner] = useState<string | null>(null);

	const [gameId, setGameId] = useState<string | null>(null);
	const [matchId, setMatchId] = useState<string | null>(null);

	

  useEffect(() => {
	const token = localStorage.getItem('jwt_token') || 'fake-token-for-testing';
	const socket = connectSocket(token);

	socket.on("tournament:waiting", function (data: { queueLength: number }) {
	  console.log(`En attente de joueurs... ${data.queueLength}/4)`);
	  setWaiting(true);
	});

    socket.on('tournament:match', function (data: {
      tournamentId: string;
      matchId: string;
      opponent: string;
      playerNumber: number;
      currentPlayer: number;
    }) {
      setGameId(data.tournamentId);
      setMatchId(data.matchId);
      setPlayerNumber(data.playerNumber);
      setCurrentPlayer(data.currentPlayer);
      setBoard(createBoard);
      setWin(0);
      setWaiting(false);
    });

	socket.on('tournament:move', function (data: { board: number[][]; currentPlayer: number }) {
      setBoard(data.board);
      setCurrentPlayer(data.currentPlayer);
    });

    socket.on('game:winner', function (data: { winner: number; waitingFinal?: boolean; eliminated?: boolean }) {
      setWin(data.winner);
      if (data.waitingFinal === true) {
        setWaitingForFinal(true);
      } else {
        setWaitingForFinal(false);
      }
    });

    socket.on('tournament:final', function (data: {
      tournamentId: string;
      matchId: string;
      opponent: string;
      playerNumber: number;
      currentPlayer: number;
    }) {
      setGameId(data.tournamentId);
      setMatchId(data.matchId);
      setPlayerNumber(data.playerNumber);
      setCurrentPlayer(data.currentPlayer);
      setBoard(createBoard);
      setWin(0);
      setWaitingForFinal(false);
      setWaiting(false);
    });

    socket.on('tournament:finished', function (data: { tournamentId: string; winnerUserId: string }) {
      setWaitingForFinal(false);
      setGameId(null);
      setMatchId(null);
      setBoard(createBoard);
      setWin(0);
      setTournamentFinishedWinner(data.winnerUserId);
    });

    socket.on('game:player_left', function () {
      setWaiting(true);
      setGameId(null);
      setMatchId(null);
      setBoard(createBoard);
      setWin(0);
      alert("L'adversaire a quitté."); //// A VOIR PLUS TARD: soit gagnant direct, soit on arrete le tournois
    });

	socket.emit('tournament:join');

	return () => {
	  socket.emit('tournament:leave');
      socket.off('tournament:waiting');
      socket.off('tournament:match');
      socket.off('tournament:move');
      socket.off('tournament:final');
      socket.off('tournament:finished');
      socket.off('game:winner');
      socket.off('game:player_left');
	  disconnectSocket();
	};
  }, []);

	const handleMove = (col: number) => {
		if (waiting || win || !gameId || !matchId) return;
		
		const socket = getSocket();
		socket.emit('tournament:make-move', { tournamentId: gameId, matchId: matchId, column: col });
	};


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