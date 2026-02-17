import { Server, Socket } from 'socket.io';
import { checkWinner } from './winLogic';
import { createBoard, placePiece } from './onlineGame';
import { prisma } from '../../lib/prisma';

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

export function addToQueue(player: Player): void {
  const exists = queue.some((p) => p.socketId === player.socketId);
  if (!exists) queue.push(player);
}

export function removeFromQueue(socketId: string): void {
  const i = queue.findIndex((p) => p.socketId === socketId);
  if (i !== -1) queue.splice(i, 1);
}

export async function createTournament(players: Player[]): Promise<Tournament | null> {
  if (players.length < 4) return null;

  const id = 'tournament_' + Date.now();

  await prisma.tournament.create({
    data: {
      id: id,
      name: id,
      status: 'IN_PROGRESS',
      //winnerId: 0,
      maxPlayers: 4,
      createdById: players[0].userId
    }
  });

  const demi1: Match = createMatch(id + '_demi1', players[0], players[1]);
  const demi2: Match = createMatch(id + '_demi2', players[2], players[3]);

  await prisma.tournamentMatch.create({
    data: {
      id: demi1.id,
      tournamentId: id,
      round: 1,
      player1Id: demi1.p1.userId,
      player2Id: demi1.p2.userId
    }
  });
  await prisma.tournamentMatch.create({
    data: {
      id: demi2.id,
      tournamentId: id,
      round: 1,
      player1Id: demi2.p1.userId,
      player2Id: demi2.p2.userId
    }
  });

  for (const player of players) {
    await prisma.tournamentParticipant.create({
      data: {
        tournamentId: id,
        userId: player.userId
      }
    });
  }

  const tournament: Tournament = {
    id,
    players,
    demi1,
    demi2,
    state: 'DEMI',
    finalStarted: false,
  };

  tournaments.push(tournament);
  return tournament;
}

function createMatch(matchId: string, p1: Player, p2: Player): Match {
  return {
    id: matchId,
    p1,
    p2,
    board: createBoard(),
    currentPlayer: p1,
  };
}

export function findTournament(tournamentId: string): Tournament | undefined {
  return tournaments.find((t) => t.id === tournamentId);
}

export function getMatch(tournament: Tournament, matchId: string): Match | undefined {
  if (tournament.demi1.id === matchId) return tournament.demi1;
  if (tournament.demi2.id === matchId) return tournament.demi2;
  if (tournament.final?.id === matchId) return tournament.final;
  return undefined;
}

export function getPlayerNumberInMatch(match: Match, userId: string): number {
  return match.p1.userId === userId ? 1 : 2;
}

function isNotHisTurn(match: Match, userId: string): boolean {
  return match.currentPlayer.userId !== userId;
}

export function setMatchWinner(
  tournamentId: string,
  matchId: string,
  winner: Player
): void {
  const tournament = findTournament(tournamentId);
  if (!tournament) return;

  if (tournament.demi1.id === matchId) tournament.demi1.winner = winner;
  if (tournament.demi2.id === matchId) tournament.demi2.winner = winner;
  if (tournament.final?.id === matchId) {
    tournament.final.winner = winner;
    tournament.state = 'DONE';
    return;
  }

  tryStartFinal(tournament);
}

function tryStartFinal(tournament: Tournament): void {
  if (tournament.state !== 'DEMI') return;
  if (!tournament.demi1.winner || !tournament.demi2.winner) return;

  tournament.final = createMatch(
    tournament.id + '_final',
    tournament.demi1.winner,
    tournament.demi2.winner
  );
  tournament.state = 'FINAL';
}

export function sendBoardToMatch(
  io: Server,
  match: Match,
  currentPlayerNumber: 1 | 2
): void {
  const payload = { board: match.board, currentPlayer: currentPlayerNumber };
  io.to(match.p1.socketId).emit('tournament:move', payload);
  io.to(match.p2.socketId).emit('tournament:move', payload);
}

export function notifyDemiFinals(io: Server, tournament: Tournament): void {
  notifyMatchPlayers(io, tournament.id, tournament.demi1);
  notifyMatchPlayers(io, tournament.id, tournament.demi2);
}

function notifyMatchPlayers(io: Server, tournamentId: string, match: Match): void {
  io.to(match.p1.socketId).emit('tournament:match', {
    tournamentId,
    matchId: match.id,
    opponent: match.p2.userId,
    playerNumber: 1,
    currentPlayer: 1,
  });
  io.to(match.p2.socketId).emit('tournament:match', {
    tournamentId,
    matchId: match.id,
    opponent: match.p1.userId,
    playerNumber: 2,
    currentPlayer: 1,
  });
}

export function notifyFinal(io: Server, tournament: Tournament): void {
  if (!tournament.final) return;

  const match = tournament.final;
  io.to(match.p1.socketId).emit('tournament:final', {
    tournamentId: tournament.id,
    matchId: match.id,
    opponent: match.p2.userId,
    playerNumber: 1,
    currentPlayer: 1,
  });
  io.to(match.p2.socketId).emit('tournament:final', {
    tournamentId: tournament.id,
    matchId: match.id,
    opponent: match.p1.userId,
    playerNumber: 2,
    currentPlayer: 1,
  });
  tournament.finalStarted = true;
}

function notifyMatchWinner(
  io: Server,
  match: Match,
  winnerNumber: 1 | 2
): void {
  io.to(match.p1.socketId).emit('game:winner', { winner: winnerNumber });
  io.to(match.p2.socketId).emit('game:winner', { winner: winnerNumber });
}

function notifyDemiFinalEnd(
  io: Server,
  match: Match,
  winnerNumber: 1 | 2
): void {
  const winnerSocketId = winnerNumber === 1 ? match.p1.socketId : match.p2.socketId;
  const loserSocketId = winnerNumber === 1 ? match.p2.socketId : match.p1.socketId;
  io.to(winnerSocketId).emit('game:winner', { winner: winnerNumber, waitingFinal: true });
  io.to(loserSocketId).emit('game:winner', { winner: winnerNumber, eliminated: true });
}

export function notifyTournamentFinished(
  io: Server,
  tournament: Tournament,
  winnerUserId: string
): void {
  tournament.players.forEach((p) => {
    io.to(p.socketId).emit('tournament:finished', {
      tournamentId: tournament.id,
      winnerUserId,
    });
  });

  prisma.tournament.update({
    where: { id: tournament.id },
    data: { status: 'COMPLETED', winnerId: winnerUserId }
  });
  
  const i = tournaments.findIndex((t) => t.id === tournament.id);
  if (i !== -1) tournaments.splice(i, 1);
}

function switchTurn(match: Match): void {
  match.currentPlayer =
    match.currentPlayer.userId === match.p1.userId ? match.p2 : match.p1;
}

export async function makeMoveForTournament(
  io: Server,
  tournamentId: string,
  matchId: string,
  userId: string,
  column: number
): Promise<void> {
  const tournament = findTournament(tournamentId);
  if (!tournament) return;

  const match = getMatch(tournament, matchId);
  if (!match) return;

  if (isNotHisTurn(match, userId)) return;

  const playerNumber = getPlayerNumberInMatch(match, userId) as 1 | 2;
  const row = placePiece(match.board, column, playerNumber);
  if (row === -1) return;

  const won = checkWinner(match.board, column, row, playerNumber);

  if (won) {
    match.winner = match.currentPlayer;
    const winnerNum = getPlayerNumberInMatch(match, match.winner.userId) as 1 | 2;
    sendBoardToMatch(io, match, winnerNum);

    const isDemi = matchId === tournament.demi1.id || matchId === tournament.demi2.id;
    if (isDemi) {

      prisma.tournamentMatch.update({
        where: { id: match.id },
        data: { winnerId: match.winner.userId }
      });

      notifyDemiFinalEnd(io, match, winnerNum);
    } else {
      notifyMatchWinner(io, match, winnerNum);
    }

    setMatchWinner(tournamentId, matchId, match.winner);

    if (tournament.state === 'FINAL' && tournament.final && !tournament.finalStarted) {
      notifyFinal(io, tournament);
    }
    if (tournament.state === 'DONE' && tournament.final?.winner) {
      notifyTournamentFinished(io, tournament, tournament.final.winner.userId);
    }
    return;
  }

  switchTurn(match);
  const nextNum = getPlayerNumberInMatch(match, match.currentPlayer.userId) as 1 | 2;
  sendBoardToMatch(io, match, nextNum);
}


export function handlePlayerLeft(io: Server, socketId: string) {
  // Trouver le tournoi et match du joueur disconnected
  let isDemi: boolean;
  isDemi = false;

  for (const tournament of tournaments) {
    let match: Match | undefined;
    let winner: Player | undefined;

    if (tournament.demi1.p1.socketId === socketId) {
      winner = tournament.demi1.p2;
      match = tournament.demi1;
	  isDemi = true;
    } else if (tournament.demi1.p2.socketId === socketId) {
      winner = tournament.demi1.p1;
      match = tournament.demi1;
	  isDemi = true;
    } else if (tournament.demi2.p1.socketId === socketId) {
      winner = tournament.demi2.p2;
      match = tournament.demi2;
	  isDemi = true;
    } else if (tournament.demi2.p2.socketId === socketId) {
      winner = tournament.demi2.p1;
      match = tournament.demi2;
	  isDemi = true;
    } else if (tournament.final && tournament.final.p1.socketId === socketId) {
      winner = tournament.final.p2;
      match = tournament.final;
    } else if (tournament.final && tournament.final.p2.socketId === socketId) {
      winner = tournament.final.p1;
      match = tournament.final;
    }

    if (match && winner) {
      match.winner = winner;
      const winnerNum = getPlayerNumberInMatch(match, winner.userId) as 1 | 2;

	io.to(winner.socketId).emit('game:winner', { 
		winner: winnerNum, 
		waitingFinal: isDemi ? true : undefined
	});

      setMatchWinner(tournament.id, match.id, winner);
      if (tournament.state === 'FINAL' && tournament.final && !tournament.finalStarted) {
        notifyFinal(io, tournament);
      }
      if (tournament.state === 'DONE' && tournament.final?.winner) {
        notifyTournamentFinished(io, tournament, tournament.final.winner.userId);
      }
      break;
    }
  }
}
