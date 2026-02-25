import { Server, Socket } from 'socket.io';
import { checkWinner } from './winLogic';
import { createBoard, placePiece, isBoardFull } from './onlineGame';
import { prisma } from '../../lib/prisma';

export interface Player {
  userId: string;
  socketId: string;
  socket: Socket;
  forfeited?: boolean;
}

export interface Match {
  id: string;
  p1: Player;
  p2: Player;
  board: number[][];
  currentPlayer: Player;
  winner?: Player;
  finished?: boolean;
}

export interface Tournament {
  id: string;
  players: Player[];
  demi1: Match;
  demi2: Match;
  final?: Match;
  state: 'DEMI' | 'FINAL' | 'DONE';
  finalStarted?: boolean;
  finished?: boolean;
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

  const created = await prisma.tournament.create({
    data: {
      name: 'tournament_' + Date.now(),
      status: 'IN_PROGRESS',
      maxPlayers: 4,
      createdById: players[0].userId
    }
  });

  const demi1Match = await prisma.tournamentMatch.create({
    data: {
      tournamentId: created.id,
      round: 1,
      player1Id: players[0].userId,
      player2Id: players[1].userId
    }
  });

  const demi2Match = await prisma.tournamentMatch.create({
    data: {
      tournamentId: created.id,
      round: 1,
      player1Id: players[2].userId,
      player2Id: players[3].userId
    }
  });

  const demi1: Match = createMatch(demi1Match.id, players[0], players[1]);
  const demi2: Match = createMatch(demi2Match.id, players[2], players[3]);

  await prisma.tournamentParticipant.createMany({
    data: players.map(player => ({
      tournamentId: created.id,
      userId: player.userId
    })),
    skipDuplicates: true,
  });

  const tournament: Tournament = {
    id: created.id,
    players,
    demi1,
    demi2,
    state: 'DEMI',
    finalStarted: false,
    finished: false,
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
    finished: false,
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

export async function setMatchWinner(
  io: Server,
  tournamentId: string,
  matchId: string,
  winner: Player
): Promise<void> {
  const tournament = findTournament(tournamentId);
  if (!tournament) return;

  if (tournament.demi1.id === matchId) tournament.demi1.winner = winner;
  if (tournament.demi2.id === matchId) tournament.demi2.winner = winner;
  if (tournament.final?.id === matchId) {
    tournament.final.winner = winner;
    tournament.state = 'DONE';
    return;
  }

  await tryStartFinal(tournament, io);
}

async function tryStartFinal(tournament: Tournament, io: Server): Promise<void> {
  if (tournament.state !== 'DEMI') return;
  if (!tournament.demi1.winner || !tournament.demi2.winner) return;
  if (tournament.final) return;

  const finalist1 = tournament.demi1.winner;
  const finalist2 = tournament.demi2.winner;

  if (finalist1.forfeited || finalist2.forfeited) {
    const winner = finalist1.forfeited ? finalist2 : finalist1;

    winner.socket.emit('tournament:opponent-left');

    await notifyTournamentFinished(io, tournament, winner.userId);
    return;
  }

  const finalMatch = await prisma.tournamentMatch.create({
    data: {
      tournamentId: tournament.id,
      round: 2,
      player1Id: tournament.demi1.winner.userId,
      player2Id: tournament.demi2.winner.userId
    }
  });

  tournament.final = createMatch(finalMatch.id, tournament.demi1.winner, tournament.demi2.winner);
  tournament.state = 'FINAL';

  notifyFinal(io, tournament);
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

function notifyMatchWinner(io: Server, match: Match, winnerNumber: 1 | 2): void {
  io.to(match.p1.socketId).emit('game:winner', { winner: winnerNumber });
  io.to(match.p2.socketId).emit('game:winner', { winner: winnerNumber });
}

function notifyDemiFinalEnd(io: Server, match: Match, winnerNumber: 1 | 2): void {
  const winnerSocketId = winnerNumber === 1 ? match.p1.socketId : match.p2.socketId;
  const loserSocketId = winnerNumber === 1 ? match.p2.socketId : match.p1.socketId;
  io.to(winnerSocketId).emit('game:winner', { winner: winnerNumber, waitingFinal: true });
  io.to(loserSocketId).emit('game:winner', { winner: winnerNumber, eliminated: true });
}

export async function notifyTournamentFinished(
  io: Server,
  tournament: Tournament,
  winnerUserId: string
): Promise<void> {
  if (tournament.finished) return;
  tournament.finished = true;

  const winnerUser = await prisma.user.findUnique({
    where: { id: winnerUserId },
    select: { username: true },
  });
  const winnerUsername = winnerUser?.username ?? winnerUserId;

  tournament.players.forEach((p) => {
    io.to(p.socketId).emit('tournament:finished', {
      tournamentId: tournament.id,
      winnerUsername,
    });
  });

  await prisma.tournament.update({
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

  if (match.finished) return;

  if (isNotHisTurn(match, userId)) return;

  const playerNumber = getPlayerNumberInMatch(match, userId) as 1 | 2;
  const row = placePiece(match.board, column, playerNumber);
  if (row === -1) return;

  const won = checkWinner(match.board, column, row, playerNumber);

  if (won) {
    match.finished = true;
    match.winner = match.currentPlayer;
    const winnerNum = getPlayerNumberInMatch(match, match.winner.userId) as 1 | 2;

    sendBoardToMatch(io, match, winnerNum);

    const isDemi = matchId === tournament.demi1.id || matchId === tournament.demi2.id;
    if (isDemi) {
      await prisma.tournamentMatch.update({
        where: { id: match.id },
        data: { winnerId: match.winner.userId }
      });
      notifyDemiFinalEnd(io, match, winnerNum);
    } else {
      notifyMatchWinner(io, match, winnerNum);
    }

    await setMatchWinner(io, tournamentId, matchId, match.winner);

    if (tournament.state === 'DONE' && tournament.final?.winner) {
      await notifyTournamentFinished(io, tournament, tournament.final.winner.userId);
    }
    return;
  }

  if (isBoardFull(match.board)) {
    match.finished = true;

    io.to(match.p1.socketId).emit('game:draw');
    io.to(match.p2.socketId).emit('game:draw');

    const winner = Math.random() < 0.5 ? match.p1 : match.p2;
    match.winner = winner;

    const isDemi = matchId === tournament.demi1.id || matchId === tournament.demi2.id;
    if (isDemi) {
      await prisma.tournamentMatch.update({
        where: { id: match.id },
        data: { winnerId: winner.userId }
      });
      notifyDemiFinalEnd(io, match, 1);
    } else {
      notifyMatchWinner(io, match, 1);
    }

    await setMatchWinner(io, tournamentId, matchId, winner);

    if (tournament.state === 'DONE' && tournament.final?.winner) {
      await notifyTournamentFinished(io, tournament, tournament.final.winner.userId);
    }
    return;
  }

  switchTurn(match);
  const nextNum = getPlayerNumberInMatch(match, match.currentPlayer.userId) as 1 | 2;
  sendBoardToMatch(io, match, nextNum);
}

export async function handlePlayerLeft(io: Server, socketId: string): Promise<void> {
  for (const tournament of tournaments) {

    if (tournament.finished) continue;

    let match: Match | undefined;
    let winner: Player | undefined;
    let isDemi = false;

    if (tournament.demi1.p1.socketId === socketId && !tournament.demi1.finished) {
      winner = tournament.demi1.p2;
      match = tournament.demi1;
      isDemi = true;
    } else if (tournament.demi1.p2.socketId === socketId && !tournament.demi1.finished) {
      winner = tournament.demi1.p1;
      match = tournament.demi1;
      isDemi = true;
    } else if (tournament.demi2.p1.socketId === socketId && !tournament.demi2.finished) {
      winner = tournament.demi2.p2;
      match = tournament.demi2;
      isDemi = true;
    } else if (tournament.demi2.p2.socketId === socketId && !tournament.demi2.finished) {
      winner = tournament.demi2.p1;
      match = tournament.demi2;
      isDemi = true;
    } else if (tournament.final && tournament.final.p1.socketId === socketId && !tournament.final.finished) {
      winner = tournament.final.p2;
      match = tournament.final;
    } else if (tournament.final && tournament.final.p2.socketId === socketId && !tournament.final.finished) {
      winner = tournament.final.p1;
      match = tournament.final;
    }

    if (match && winner) {
      match.finished = true;
      match.winner = winner;
      const winnerNum = getPlayerNumberInMatch(match, winner.userId) as 1 | 2;

      if (isDemi) {
        await prisma.tournamentMatch.update({
          where: { id: match.id },
          data: { winnerId: winner.userId }
        });
        io.to(winner.socketId).emit('game:winner', {
          winner: winnerNum,
          waitingFinal: true,
        });
      } else {
        winner.socket.emit('tournament:opponent-left');
        io.to(winner.socketId).emit('game:winner', { winner: winnerNum });
      }

      await setMatchWinner(io, tournament.id, match.id, winner);

      if (tournament.state === 'DONE' && tournament.final?.winner) {
        await notifyTournamentFinished(io, tournament, tournament.final.winner.userId);
      }
      break;
    }

    const isWaitingForFinal =
      (tournament.demi1.finished && tournament.demi1.winner?.socketId === socketId) ||
      (tournament.demi2.finished && tournament.demi2.winner?.socketId === socketId);

    if (!isWaitingForFinal) continue;

    if (tournament.final && !tournament.final.finished) {
      const finalWinner =
        tournament.final.p1.socketId === socketId
          ? tournament.final.p2
          : tournament.final.p1;

      tournament.final.finished = true;
      tournament.final.winner = finalWinner;
      const winnerNum = getPlayerNumberInMatch(tournament.final, finalWinner.userId) as 1 | 2;

      finalWinner.socket.emit('tournament:opponent-left');
      io.to(finalWinner.socketId).emit('game:winner', { winner: winnerNum });

      await setMatchWinner(io, tournament.id, tournament.final.id, finalWinner);

      if (tournament.state === 'DONE') {
        await notifyTournamentFinished(io, tournament, finalWinner.userId);
      }
    } else {
      const leavingPlayer =
        tournament.demi1.winner?.socketId === socketId
          ? tournament.demi1.winner
          : tournament.demi2.winner;

      if (leavingPlayer) {
        leavingPlayer.forfeited = true;
      }
    }
    break;
  }
}