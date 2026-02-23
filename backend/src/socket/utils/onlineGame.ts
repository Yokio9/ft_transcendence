import { Socket } from 'socket.io';


export interface Player {
  userId: string;
  socketId: string;
  socket: Socket;
  username: string;
}

export interface Game {
  id: string;
  p1: Player;
  p2: Player;
  board: number[][];
  currentPlayer: Player;
}


export const queue: Player[] = [];
export const games: Game[] = [];

export function addToQueue(player: Player) {
  const exists = queue.find(p => p.socketId === player.socketId);
  if (!exists) {
    queue.push(player);
  }
}

export function removeFromQueue(socketId: string) {
  const index = queue.findIndex(p => p.socketId === socketId);
  if (index !== -1) {
    queue.splice(index, 1);
  }
}

export function tryCreateGame(): Game | null {
  if (queue.length < 2) return null;

  const players = queue.splice(0, 2);
  const id = 'game_' + Date.now();

  const game: Game = {
    id,
    p1: players[0],
    p2: players[1],
    board: createBoard(),
    currentPlayer: players[0]
  };

  games.push(game);
  return game;
}

export function createBoard(): number[][] {
  return Array.from({ length: 6 }, () => Array(7).fill(0));
}

export function placePiece(board: number[][], column: number, playerNumber: number): number {
  for (let row = 5; row >= 0; row--) {
	if (board[row][column] === 0) {
	  board[row][column] = playerNumber;
	  return row;
	}
  }
  return -1;
}

export function isBoardFull(board: number[][]): boolean {
  return board[0].every(cell => cell !== 0);
}

export function findGame(gameId: string): Game | undefined {
  return games.find(g => g.id === gameId);
}

export function findGameBySocket(socketId: string): Game | undefined {
  return games.find(
    g => g.p1.socketId === socketId || g.p2.socketId === socketId
  );
}

export function removeGame(gameId: string) {
  const index = games.findIndex(g => g.id === gameId);
  if (index !== -1) {
    games.splice(index, 1);
  }
}
