import { Socket } from 'socket.io';


export interface Player {
  userId: string;
  socketId: string;
  socket: Socket;
}

export interface Match {
  id: string;
  p1: Player;
  p2: Player;
  winner?: Player;
}

export interface Tournament {
  id: string;
  players: Player[];
  demi1: Match;
  demi2: Match;
  final?: Match;
  state: 'DEMI' | 'FINAL' | 'DONE';
}


export const queue: Player[] = [];
export const tournaments: Tournament[] = [];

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

export function createTournament(): Tournament | null {
  if (queue.length < 4) return null;

  const players = queue.splice(0, 4);
  const id = 'tournament_' + Date.now();

  const demi1: Match = {
    id: id + '_demi1',
    p1: players[0],
    p2: players[1]
  };

  const demi2: Match = {
    id: id + '_demi2',
    p1: players[2],
    p2: players[3]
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

  checkIfFinalReady(tournament);
}

function checkIfFinalReady(t: Tournament) {
  if (
    t.state === 'DEMI' &&
    t.demi1.winner &&
    t.demi2.winner
  ) {
    t.final = {
      id: t.id + '_final',
      p1: t.demi1.winner,
      p2: t.demi2.winner
    };
    t.state = 'FINAL';
  }
}

export function setFinalWinner(
  tournamentId: string,
  winner: Player
) {
  const t = findTournament(tournamentId);
  if (!t || !t.final) return;

  t.final.winner = winner;
  t.state = 'DONE';
}
