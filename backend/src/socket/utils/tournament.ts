import { Server, Socket } from 'socket.io';
import { checkWinner } from "./winLogic";


export interface Player {
  userId: string;
  socketId: string;
  socket: Socket;
}

export interface Match {
  id: string;
  p1: Player;
  p2: Player;
  board: number[][];
  currentPlayer: Player;
  winner?: Player;
}

export interface Tournament {
  id: string;
  players: Player[];
  demi1: Match;
  demi2: Match;
  final?: Match;
  state: 'DEMI' | 'FINAL' | 'DONE';
  finalStarted?: boolean;
}


export const queue: Player[] = [];
export const tournaments: Tournament[] = [];


export function createEmptyBoard() {
  return Array.from({ length: 6 }, () => Array(7).fill(0));
}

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

export function createTournament(socket: Socket): Tournament | null {
  if (queue.length < 4) {
	socket.emit("tournament:waiting", { queueLength: queue.length });
	return null;
  }
  const players = queue.splice(0, 4);
  const id = 'tournament_' + Date.now();

  const demi1: Match = {
	id: id + '_demi1',
	p1: players[0],
	p2: players[1],
	board: createEmptyBoard(),
	currentPlayer: players[0]
  };

  const demi2: Match = {
    id: id + '_demi2',
    p1: players[2],
    p2: players[3],
	board: createEmptyBoard(),
	currentPlayer: players[2]
  };

  const tournament: Tournament = {
    id,
    players,
    demi1,
    demi2,
    state: 'DEMI'
  };

  tournaments.push(tournament);
  return tournament;
}

function findTournament(id: string): Tournament | undefined {
  return tournaments.find(t => t.id === id);
}

export function setMatchWinner(
  tournamentId: string,
  matchId: string,
  winner: Player
) {
  const tournament = findTournament(tournamentId);
  if (!tournament) return;

  if (tournament.demi1.id === matchId) {
    tournament.demi1.winner = winner;
  }

  if (tournament.demi2.id === matchId) {
    tournament.demi2.winner = winner;
  }

  if (tournament.state === 'DEMI') {
    checkIfFinalReady(tournament);
  }

  if (tournament.final && tournament.final.id === matchId) {
    tournament.final.winner = winner;
    tournament.state = 'DONE';
  }
}

function checkIfFinalReady(t: Tournament) {
  if (
    t.state === 'DEMI' &&
    t.demi1.winner &&
    t.demi2.winner
  ) {
    t.final = {
		id: t.id + '_final',
		p1: t.demi1.winner!,
		p2: t.demi2.winner!,
		board: createEmptyBoard(),
		currentPlayer: t.demi1.winner!
    };
    t.state = 'FINAL';
  }
}



export function startDemiFinals(io: Server, tournament: Tournament) {
  io.to(tournament.demi1.p1.socketId).emit("tournament:match", {
    tournamentId: tournament.id,
    matchId: tournament.demi1.id,
    opponent: tournament.demi1.p2.userId
  });

  io.to(tournament.demi1.p2.socketId).emit("tournament:match", {
    tournamentId: tournament.id,
    matchId: tournament.demi1.id,
    opponent: tournament.demi1.p1.userId
  });

  io.to(tournament.demi2.p1.socketId).emit("tournament:match", {
    tournamentId: tournament.id,
    matchId: tournament.demi2.id,
    opponent: tournament.demi2.p2.userId
  });

  io.to(tournament.demi2.p2.socketId).emit("tournament:match", {
    tournamentId: tournament.id,
    matchId: tournament.demi2.id,
    opponent: tournament.demi2.p1.userId
  });
}

export function startFinal(io: Server, tournament: Tournament) {
  if (!tournament.final) return;

  io.to(tournament.final.p1.socketId).emit("tournament:final", {
    tournamentId: tournament.id,
    matchId: tournament.final.id,
    opponent: tournament.final.p2.userId
  });

  io.to(tournament.final.p2.socketId).emit("tournament:final", {
    tournamentId: tournament.id,
    matchId: tournament.final.id,
    opponent: tournament.final.p1.userId
  });
}

export function removeTournament(tournamentId: string) {
  const index = tournaments.findIndex(t => t.id === tournamentId);
  if (index !== -1) {
    tournaments.splice(index, 1);
  }
}

function getTournament(tournamentId: string) {
  return tournaments.find(t => t.id === tournamentId);
}


export function makeMoveForTournament(io: Server, tournamentId: string, playerId: string, column: number) { 
	const t = getTournament(tournamentId);
	if (!t) return null;

	

}
