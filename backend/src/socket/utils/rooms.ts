import { Socket } from 'socket.io';

interface WaitingPlayer {
  userId: string;
  socketId: string;
  socket: Socket;
  timestamp: number;
}

// (si tournois)
interface ActiveGame {
  gameId: string;
  player1: string;
  player2: string;
  player1UserId: string;
  player2UserId: string;
  board: number[][];
  currentPlayer: number;
}

const waitingPlayers: WaitingPlayer[] = [];
const activeGames = new Map<string, ActiveGame>();

export const addPlayerToQueue = (userId: string, socketId: string, socket: Socket): void => {
  if (!waitingPlayers.some(p => p.socketId === socketId)) {
    waitingPlayers.push({ userId, socketId, socket, timestamp: Date.now() });
  }
};

export const removePlayerFromQueue = (socketId: string): void => {
  const index = waitingPlayers.findIndex(p => p.socketId === socketId);
  if (index !== -1) {
    waitingPlayers.splice(index, 1);
  }
};

export const findMatch = (currentSocketId: string): WaitingPlayer | undefined => {
  const opponent = waitingPlayers.find(p => p.socketId !== currentSocketId);
  if (opponent) {
    removePlayerFromQueue(opponent.socketId);
    return opponent;
  }
  return undefined;
};

export const createGame = (
  player1SocketId: string, 
  player2SocketId: string,
  player1UserId: string,
  player2UserId: string
): string => {
  const gameId = `game_${Date.now()}`;
  activeGames.set(gameId, {
    gameId,
    player1: player1SocketId,
    player2: player2SocketId,
    player1UserId,
    player2UserId,
    board: Array.from({ length: 6 }, () => Array(7).fill(0)),
    currentPlayer: 1
  });
  return gameId;
};

export const getGame = (socketId: string): { gameId: string; game: ActiveGame } | null => {
  for (const [id, game] of activeGames.entries()) {
    if (game.player1 === socketId || game.player2 === socketId) {
      return { gameId: id, game };
    }
  }
  return null;
};

export const deleteGame = (gameId: string): void => {
  activeGames.delete(gameId);
};

export const getActiveGames = () => activeGames;