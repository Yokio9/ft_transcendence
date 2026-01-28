import { Server, Socket } from 'socket.io';
import { checkWinner } from "./winLogic";
import { 
	createBoard,
	placePiece,
} from './onlineGame';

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
	p2: players[1],
	board: createBoard(),
	currentPlayer: players[0]
  };

  const demi2: Match = {
    id: id + '_demi2',
    p1: players[2],
    p2: players[3],
	board: createBoard(),
	currentPlayer: players[2]
  };

  const tournament: Tournament = {
    id,
    players,
    demi1,
    demi2,
    state: 'DEMI',
	finalStarted: false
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
		board: createBoard(),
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

function getPlayerMatch(t: Tournament, playerId: string) {
  if (t.final &&
      (t.final.p1.userId === playerId || t.final.p2.userId === playerId)) {
    return t.final;
  }

  if (t.demi1.p1.userId === playerId || t.demi1.p2.userId === playerId) {
    return t.demi1;
  }

  if (t.demi2.p1.userId === playerId || t.demi2.p2.userId === playerId) {
    return t.demi2;
  }

  return undefined;
}

function getPlayerNumber(match: Match, playerId: string): number {
  return match.p1.userId === playerId ? 1 : 2;
}



function isNotPlayerTurn(match: Match, playerId: string): boolean {
  return match.currentPlayer.userId !== playerId;
}

function emitBoard(io: Server, match: Match, currentPlayerId: string | null) {
  io.to(match.p1.socketId).emit('game:move', {
    board: match.board,
    currentPlayer: currentPlayerId
  });

  io.to(match.p2.socketId).emit('game:move', {
    board: match.board,
    currentPlayer: currentPlayerId
  });
}

function handleMatchWin(io: Server, t: Tournament, match: Match) {
  match.winner = match.currentPlayer;

  emitBoard(io, match, null);

  io.to(match.p1.socketId).emit('game:winner', {
    winner: match.winner.userId
  });

  io.to(match.p2.socketId).emit('game:winner', {
    winner: match.winner.userId
  });

  setMatchWinner(t.id, match.id, match.winner);

  if (t.state === 'FINAL' && t.final && !t.finalStarted) {
    t.finalStarted = true;
    startFinal(io, t);
  }

  if (t.state === 'DONE' && t.final?.winner) {
    t.players.forEach(p =>
      io.to(p.socketId).emit('tournament:finished', {
        tournamentId: t.id,
        winnerUserId: t.final!.winner!.userId
      })
    );
    removeTournament(t.id);
  }
}

function switchPlayer(match: Match) {
  match.currentPlayer =
    match.currentPlayer.userId === match.p1.userId
      ? match.p2
      : match.p1;
}

export function makeMoveForTournament(io: Server, tournamentId: string, matchId: string, playerId: string, column: number) { 
	const tournament = getTournament(tournamentId);
	if (!tournament) return;

  let match: Match | undefined = undefined;
  if (tournament.demi1.id === matchId)
    match = tournament.demi1;
  else if (tournament.demi2.id === matchId)
    match = tournament.demi2;
  else if (tournament.final && tournament.final.id === matchId)
    match = tournament.final;

  if (!match) return;

  if (isNotPlayerTurn(match, playerId)) return;

  const playerNumber = getPlayerNumber(match, playerId);

  const rowPlaced = placePiece(match.board, column, playerNumber);
  if (rowPlaced === -1) return;

  const hasWon = checkWinner(
    match.board,
    column,
    rowPlaced,
    playerNumber
  );

  if (hasWon) {
    handleMatchWin(io, tournament, match);
    return;
  }

  switchPlayer(match);
  emitBoard(io, match, match.currentPlayer.userId);

}
