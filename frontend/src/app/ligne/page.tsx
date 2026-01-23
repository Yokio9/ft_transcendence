'use client'
import { useEffect, useState } from "react";
import Board from "../../components/Board";
import Image from "next/image"
import VideoBackground from "../../components/VideoBackground";
import { connectSocket, disconnectSocket, getSocket } from "../../lib/socket";

export default function Ligne() {
  const [player, setPlayer] = useState('bg-red-600');
  const grid = Array.from({ length: 6 }, () => Array(7).fill(0));
  const [board, setBoard] = useState(grid);
  const [playerNumber, setPlayerNumber] = useState(1);
  const [win, setWin] = useState(0);
  const [waiting, setWaiting] = useState(true);

  useEffect(() => {
    // TODO: Recup le vrai token JWT
    const token = localStorage.getItem('jwt_token') || 'fake-token-for-testing';
    
    const socket = connectSocket(token);

    socket.on('connect_error', (error) => {
      console.error('Connection error:', error.message);
    });

    socket.on('connect', () => {
      console.log('Connected to server');
      socket.emit('game:join-queue');
    });

    socket.on('game:matched', (data) => {
      setPlayerNumber(data.playerNumber);
      setWaiting(false);

      if (data.playerNumber === 1) {
        setPlayer('bg-red-600');
      } else {
        setPlayer('bg-yellow-400');
      }
    });

    socket.on('game:move', (data) => {
      const newBoard = [...data.board].reverse();
      setBoard(newBoard);
      setPlayerNumber(data.currentPlayer);

      if (data.currentPlayer === 1) {
        setPlayer('bg-red-600');
      } else {
        setPlayer('bg-yellow-400');
      }
    });

    socket.on('game:winner', (data) => {
      setWin(data.winner);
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
        <VideoBackground src="/themes/ligne/videos/background.mp4" />

        <div className="flex flex-col items-center justify-center h-screen gap-4">
            <Image
                src="/themes/ligne/images/ligne.gif"
                alt="ligne"
                width={400}
                height={400}
            />

          <p className="text-black text-2xl">
            En attente d'un adversaire...
          </p>
        </div>
      </>
    );
  }

  return (
    <>
      <VideoBackground src="/themes/ligne/videos/background.mp4" />
      <Board
        player={player}
        setPlayer={setPlayer}
        board={board}
        setBoard={setBoard}
        win={win}
        setWin={setWin}
        playerNumber={playerNumber}
        setPlayerNumber={setPlayerNumber}
        theme="themes"
        onMove={handleMove}
      />
    </>
  );
}