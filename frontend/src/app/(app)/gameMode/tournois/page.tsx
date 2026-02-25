'use client';
import { useEffect, useState, useRef, useCallback } from 'react';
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
import { useAuth } from "@/src/hooks";

const EMPTY_BOARD = () => Array.from({ length: 6 }, () => Array(7).fill(0));

export default function Tournois() {
  const { theme } = useTheme();
  const { playSound } = useAudio();
  const socket = useSocket();
  const { user } = useAuth();

  // Ref pour eviter d'émettre tournament:leave au démontage si on vient de rejouer
  const isReplayingRef = useRef(false);
  const playerNumberRef = useRef(1);

  const [board, setBoard] = useState<number[][]>(EMPTY_BOARD());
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
  const [opponentLeft, setOpponentLeft] = useState(false);

  // Garder des refs sur les valeurs critiques
  const waitingRef = useRef(true);
  const winRef = useRef(0);
  const gameIdRef = useRef<string | null>(null);
  const matchIdRef = useRef<string | null>(null);

  const updateWaiting = (val: boolean) => { waitingRef.current = val; setWaiting(val); };
  const updateWin = (val: number) => { winRef.current = val; setWin(val); };
  const updateGameId = (val: string | null) => { gameIdRef.current = val; setGameId(val); };
  const updateMatchId = (val: string | null) => { matchIdRef.current = val; setMatchId(val); };


  useEffect(() => {
    if (!socket.connected) {
      socket.connect();
    }

    // Rejoindre le tournoi au premier montage
    isReplayingRef.current = false;
    socket.emit('tournament:join');

    function onWaiting(data: { queueLength: number }) {
      console.log(`En attente de joueurs... ${data.queueLength}/4`);
      updateWaiting(true);
    }

    function onMatch(data: {
      tournamentId: string;
      matchId: string;
      opponent: string;
      playerNumber: number;
      currentPlayer: number;
    }) {
      updateGameId(data.tournamentId);
      updateMatchId(data.matchId);
      setPlayerNumber(data.playerNumber);
      playerNumberRef.current = data.playerNumber;
      setCurrentPlayer(data.currentPlayer);
      setBoard(EMPTY_BOARD());
      updateWin(0);
      updateWaiting(false);
      setWaitingForFinal(false);
      setTournamentFinishedWinner(null);
      setCount(5);
	  setOpponentLeft(false);
      setOpponentFound(true);
    }

    function onMove(data: { board: number[][]; currentPlayer: number }) {
      setBoard(data.board);
      setCurrentPlayer(data.currentPlayer);
    }

    function onWinner(data: { winner: number; waitingFinal?: boolean; eliminated?: boolean }) {
      updateWin(data.winner);
      if (data.winner === playerNumberRef.current) {
        playSound('win');
      } else {
        playSound('lose');
      }
      if (data.waitingFinal === true) {
        setWaitingForFinal(true);
      } else {
        setWaitingForFinal(false);
      }
    }

    function onFinal(data: {
      tournamentId: string;
      matchId: string;
      opponent: string;
      playerNumber: number;
      currentPlayer: number;
    }) {
      updateGameId(data.tournamentId);
      updateMatchId(data.matchId);
      setPlayerNumber(data.playerNumber);
      playerNumberRef.current = data.playerNumber;
      setCurrentPlayer(data.currentPlayer);
      setBoard(EMPTY_BOARD());
      updateWin(0);
      setWaitingForFinal(false);
      updateWaiting(false);
      setCount(5);
	  setOpponentLeft(false);
      setStartingFinal(true);
    }

    function onFinished(data: { tournamentId: string; winnerUsername: string }) {
      setWaitingForFinal(false);
      updateGameId(null);
      updateMatchId(null);
      setBoard(EMPTY_BOARD());
      updateWin(0);
      setTournamentFinishedWinner(data.winnerUsername);
    }

	function onOpponentLeft() {
      setOpponentLeft(true);
      playSound('win');
    }

    socket.on('tournament:waiting', onWaiting);
    socket.on('tournament:match', onMatch);
    socket.on('tournament:move', onMove);
    socket.on('game:winner', onWinner);
    socket.on('tournament:final', onFinal);
    socket.on('tournament:finished', onFinished);
	socket.on('tournament:opponent-left', onOpponentLeft);

    socket.on('game:draw', () => {
      if (winRef.current === 0)
        updateWin(3);
    });

    return () => {
      socket.off('tournament:waiting', onWaiting);
      socket.off('tournament:match', onMatch);
      socket.off('tournament:move', onMove);
      socket.off('game:winner', onWinner);
      socket.off('tournament:final', onFinal);
      socket.off('tournament:finished', onFinished);
	  socket.off('game:draw');
	  socket.off('tournament:opponent-left', onOpponentLeft);

      // leave que si c'est pas un replay
      if (!isReplayingRef.current) {
        socket.emit('tournament:leave');
      }
    };
  }, []);

  // Countdown
  useEffect(() => {
    if (!opponentFound && !startingFinal) return;
    setCount(5);
    const id = setInterval(() => {
      setCount(c => {
        if (c <= 1) {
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

  const handleMove = useCallback((col: number) => {
    // Utiliser les refs pour avoir les valeurs actuelles sans recréer le callback
    if (waitingRef.current || winRef.current || !gameIdRef.current || !matchIdRef.current) return;
    const s = getSocket();
    s.emit('tournament:make-move', {
      tournamentId: gameIdRef.current,
      matchId: matchIdRef.current,
      column: col,
    });
  }, []);

  function handleTournamentReplay() {
    isReplayingRef.current = true;

    // Reset tous les états /!\
    setTournamentFinishedWinner(null);
    updateWaiting(true);
    updateWin(0);
    setBoard(EMPTY_BOARD());
    setPlayerNumber(1);
    playerNumberRef.current = 1;
    setCurrentPlayer(1);
    setOpponentFound(false);
    setStartingFinal(false);
    setWaitingForFinal(false);
	setOpponentLeft(false);
    updateGameId(null);
    updateMatchId(null);

    socket.emit('tournament:join');
  }


  // 1. Attente de tournoi ou countdown adversaire trouvé
  if (waiting || opponentFound) {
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

  // 2. Attente de la finale (gagnant demi) ou countdown finale
  if (startingFinal || waitingForFinal) {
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

  // 3. Tournoi terminé
  if (tournamentFinishedWinner) {
    return (
      <>
        <VideoBackground src={`/${theme}/tournois/videos/background.mp4`} />
        <Dialog open={true} onOpenChange={() => {}}>
          <DialogContent
            className="sm:max-w-md"
            onPointerDownOutside={(e) => e.preventDefault()}
          >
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

  // 4. Match
  return (
    <>
      <VideoBackground src={`/${theme}/tournois/videos/background.mp4`} />

	       {opponentLeft && (
        <Dialog open={true} onOpenChange={() => {}}>
          <DialogContent
            className="sm:max-w-md"
            onPointerDownOutside={(e) => e.preventDefault()}
          >
            <DialogHeader>
              <DialogTitle>Victoire par forfait !</DialogTitle>
              <DialogDescription>
                Votre adversaire a quitté la partie. Vous remportez ce match !
              </DialogDescription>
            </DialogHeader>
            <p>Que voulez-vous faire maintenant ?</p>
            <DialogFooter>
              <Button onClick={handleTournamentReplay} type="button">
                Rejouer un tournoi
              </Button>
              <Button asChild>
                <Link href="/gameMode">Changer de mode de jeu</Link>
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
      <div className="flex flex-wrap items-center content-center gap-10 mx-10 justify-center h-[80vh]">
        <BoardOnline
          board={board}
          win={win}
          playerNumber={playerNumber}
          currentPlayer={currentPlayer}
          theme={theme}
          onMove={handleMove}
          showReplayModal={false}
        />
        <ChatOnline
          gameId={gameId}
          playerNumber={playerNumber}
        />
      </div>
    </>
  );
}