'use client'
import { useEffect, useState, useRef } from "react";
import { useTheme } from "@/src/context/ThemeContext";
import { useAudio } from "@/src/context/AudioContext";
import { useSocket } from '@/src/context/SocketContext';
import { getSocket } from '../../../../lib/socket';
import Image from "next/image"
import VideoBackground from "../../../../components/VideoBackground";
import BoardOnline from "../components/BoardOnline";
import ChatOnline from "../components/ChatOnline"
import { ScoreModal } from "../components/ScoreModal";
import MessageModal from "@/src/components/MessageModal";

export default function Ligne () {
	const { theme } = useTheme();
	const { playSound } = useAudio();
	const socket = useSocket();

	const leaveTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

	const [modal, setModal] = useState(false);
	const [modalType, setModalType] = useState<'playerLeft' | 'connectionError' | null>(null);
	const grid = Array.from({ length: 6 }, () => Array(7).fill(0));
	const [board, setBoard] = useState(grid);
	const [playerNumber, setPlayerNumber] = useState(1);
	const [currentPlayer, setCurrentPlayer] = useState(1);
	const [win, setWin] = useState(0);
	const [waiting, setWaiting] = useState(true);
	const [gameId, setGameId] = useState<string | null>(null);
	const [opponentId, setOpponentId] = useState<string | null>(null);


	useEffect(() => {

	if (leaveTimeoutRef.current) {
	  clearTimeout(leaveTimeoutRef.current);
	  leaveTimeoutRef.current = null;
	} else {
	  socket.emit('game:join-queue');
	}

	if (!socket.connected) {
		socket.connect();
	}

	socket.on('connect_error', (error: Error) => {
		console.error('Connection error:', error.message);
		setModalType('connectionError');
		setModal(true);
	});

	socket.on('game:matched', (data: { playerNumber: number; gameId: string; player1Id: string; player2Id: string }) => {
	  setPlayerNumber(data.playerNumber);
	  setGameId(data.gameId);
	  setCurrentPlayer(1);
	  setWaiting(false);
	  playSound('start');
	  socket.emit('chat:join', data.gameId);

	  const opponent = data.playerNumber === 1 ? data.player2Id : data.player1Id;
  	  setOpponentId(opponent);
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

	socket.on('game:draw', () => {
	  setWin(3);
	});

	socket.on('game:player_left', () => {
		setModalType('playerLeft');
		setModal(true);
	});

	return () => {
	  socket.off('connect_error');
	  socket.off('game:matched');
	  socket.off('game:move');
	  socket.off('game:winner');
	  socket.off('game:player_left');
	  socket.off('game:draw');

	  leaveTimeoutRef.current = setTimeout(() => {
		socket.emit('game:leave');
	  }, 200);
	};
  }, [playSound]);

  const handleMove = (col: number) => {
	if (waiting || win) return;
	const socket = getSocket();
	socket.emit('game:make-move', { column: col });
  };

  if (waiting) {
	return (
		<>
			<VideoBackground src={`/${theme}/ligne/videos/background.mp4`}/>

			<div className="flex flex-col items-center justify-center h-[73vh] gap-4">
				<Image
					src={`/${theme}/ligne/images/ligne.gif`}
					alt="ligne"
					width={800}
					height={600}
					className="w-[60vw] md:w-[40vw] lg:w-[30vw] h-auto"
				/>

				<div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl px-8 py-5 text-center shadow-lg">
					<p className="text-black text-2xl drop-shadow-md">
						En attente d&apos;un adversaire...
					</p>
				</div>
		  	</div>
		</>
	)}
	return (
		<>
			{modalType && (
				<MessageModal
					open={modal}
					setOpen={setModal}
					what={modalType}
				/>
			)}
			<VideoBackground src={`/${theme}/ligne/videos/background.mp4`}/>
			<div className="flex flex-wrap items-start gap-10 mx-15 justify-center h-[65vh] pt-[2vh]">
					<BoardOnline
						board={board}
						win={win}
						playerNumber={playerNumber}
						currentPlayer={currentPlayer}
						theme={theme}
						onMove={handleMove}
					/>
				<div className="flex flex-col items-center gap-5 [@media(width>=1088px)]:gap-10 w-96">
					<ChatOnline
					gameId={gameId}
					playerNumber={playerNumber}
					/>
					<ScoreModal opponentId={opponentId}/>
				</div>
			</div>
		</>
	);
}
