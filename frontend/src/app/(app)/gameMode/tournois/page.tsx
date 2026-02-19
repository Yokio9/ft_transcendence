'use client';
import { useEffect, useState, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useTheme } from '@/src/context/ThemeContext';
import { useAudio } from '@/src/context/AudioContext';
import { useSocket } from '@/src/context/SocketContext';
import VideoBackground from '../../../../components/VideoBackground';
import BoardOnline from '../components/BoardOnline';
import ChatOnline from '../components/ChatOnline';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { getSocket } from '../../../../lib/socket';

export default function Tournois () {
	const { theme } = useTheme();
	const { playSound } = useAudio();
	const socket = useSocket();

	const leaveTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

	const createBoard = Array.from({ length: 6 }, () => Array(7).fill(0));
	const [board, setBoard] = useState(createBoard);
	const [playerNumber, setPlayerNumber] = useState(1);
	const [currentPlayer, setCurrentPlayer] = useState(1);
	const [win, setWin] = useState(0);
	const [waiting, setWaiting] = useState(true);
	const [waitingForFinal, setWaitingForFinal] = useState(false);
	const [tournamentFinishedWinner, setTournamentFinishedWinner] = useState<string | null>(null);
	const [opponentFound, setOpponentFound] = useState(false);
	const [startingFinal, setStartingFinal] = useState(false);
	const [count, setCount] = useState(5);

	const [gameId, setGameId] = useState<string | null>(null);
	const [matchId, setMatchId] = useState<string | null>(null);


  useEffect(() => {

    if (leaveTimeoutRef.current) {
      clearTimeout(leaveTimeoutRef.current);
      leaveTimeoutRef.current = null;
    } else {
      socket.emit('tournament:join');
    }

	if (!socket.connected) {
		socket.connect();
	}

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
      setCount(5);
      setOpponentFound(true);
    });

	socket.on('tournament:move', function (data: { board: number[][]; currentPlayer: number }) {
      setBoard(data.board);
      setCurrentPlayer(data.currentPlayer);
    });

    socket.on('game:winner', function (data: { winner: number; waitingFinal?: boolean; eliminated?: boolean }) {
      setWin(data.winner);
      if (data.winner === playerNumber) {
        playSound('win');
      } else {
        playSound('lose');
      }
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
      setCount(5);
      setStartingFinal(true);
    });

    socket.on('tournament:finished', function (data: { tournamentId: string; winnerUserId: string }) {
      setWaitingForFinal(false);
      setGameId(null);
      setMatchId(null);
      setBoard(createBoard);
      setWin(0);
      setTournamentFinishedWinner(data.winnerUserId);
    });

	return () => {
      socket.off('tournament:waiting');
      socket.off('tournament:match');
      socket.off('tournament:move');
      socket.off('tournament:final');
      socket.off('tournament:finished');
      socket.off('game:winner');

      leaveTimeoutRef.current = setTimeout(() => {
        socket.emit('tournament:leave');
      }, 200);

	};
		// eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playSound]);

	const handleMove = (col: number) => {
		if (waiting || win || !gameId || !matchId) return;

		const socket = getSocket();
		socket.emit('tournament:make-move', { tournamentId: gameId, matchId: matchId, column: col });
	};

	function handleTournamentReplay() {
		setTournamentFinishedWinner(null);
		setWaiting(true);
		const socket = getSocket();
		socket.emit('tournament:join');
	}

  useEffect(() => {
    if (!opponentFound && !startingFinal) return;
    const id = setInterval(() => {
      setCount(c => {
        if (c <= 0) {
          clearInterval(id);
          setOpponentFound(false);
          setStartingFinal(false);
          playSound('start');
          return 0;
        }
        return c - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [opponentFound, startingFinal, playSound]);

  // 1. Attente de tournoi
  if (waiting || opponentFound) {
    return (
      <>
        <VideoBackground
          src={`/${theme}/tournois/videos/background.mp4`}
        />
        <div className="flex flex-col items-center gap-4">
          <Image
            src={`/${theme}/tournois/images/tournois.gif`}
            alt="Tournois"
            width={800}
            height={600}
            className="w-[60vw] md:w-[40vw] lg:w-[30vw] h-auto"
          />
					<div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl px-8 py-5 text-center shadow-lg">
					{waiting ? (
          	<p className="text-black text-2xl drop-shadow-md">
            	En attente d&apos;adversaires... (4 joueurs)
						</p>
					) : (
						<>
							<p className="text-black text-2xl drop-shadow-md">
								Nous vous avons trouvé un adversaire
							</p>
							<p className="text-black text-2xl drop-shadow-md">
								La partie commencera dans {count}
							</p>
						</>
					)}
					</div>
        </div>
      </>
    );
  }
  // 2. Attente de final pour le gagnant
  if (waitingForFinal || startingFinal) {
    return (
      <>
        <VideoBackground src={`/${theme}/tournois/videos/background.mp4`} />
        <div className="flex flex-col items-center gap-4">
          <Image
            src={`/${theme}/tournois/images/tournois.gif`}
            alt="Tournois"
            width={800}
            height={600}
            className="w-[60vw] md:w-[40vw] lg:w-[30vw] h-auto"
          />
					<div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl px-8 py-5 text-center shadow-lg">
					{waitingForFinal ? (
          	<>
							<p className="text-black text-2xl font-semibold drop-shadow-md">
								Vous avez gagné votre demi-finale !
							</p>
							<p className="text-black text-xl drop-shadow-md">
								En attente de votre adversaire pour jouer la finale...
							</p>
						</>
					) : (
						<>
							<p className="text-black text-2xl drop-shadow-md">
								Votre adversaire a terminé sa demi-finale
							</p>
							<p className="text-black text-2xl drop-shadow-md">
								La Finale commencera dans {count}
							</p>
						</>
					)}
					</div>

        </div>
      </>
    );
  }
  // 3. Message final
  if (tournamentFinishedWinner) {
    return (
      <>
        <VideoBackground src={`/${theme}/tournois/videos/background.mp4`} />
        <Dialog open={true} onOpenChange={function () {}}>
          <DialogContent className="sm:max-w-md" onPointerDownOutside={function (e) { e.preventDefault(); }}>
            <DialogHeader>
              <DialogTitle>Tournoi terminé !</DialogTitle>
              <DialogDescription>
                Gagnant du tournoi : {tournamentFinishedWinner}
              </DialogDescription>
            </DialogHeader>
            <p>Que voulez-vous faire maintenant ?</p>
            <DialogFooter>
              <Button onClick={handleTournamentReplay} type="button">
                Rejouer
              </Button>
              <Button asChild>
                <Link href="/gameMode">Changer de mode de jeu</Link>
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </>
    );
  }
  	// Match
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
				showReplayModal={!waitingForFinal}
			/>
			<ChatOnline
				gameId={gameId}
				playerNumber={playerNumber}
			/>
		</div>
	  </>
	);

}