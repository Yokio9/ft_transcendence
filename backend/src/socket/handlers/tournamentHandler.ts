import { Server, Socket } from "socket.io";
import { prisma } from '../../lib/prisma';
import {
  addToQueue,
  removeFromQueue,
  createTournament,
  notifyDemiFinals,
  makeMoveForTournament,
  handlePlayerLeft,
  queue,
  tournaments,
} from "../utils/tournamentGame";

export function setupTournamentHandlers(io: Server, socket: Socket) {

  socket.on('tournament:join', async () => {
    const userId = socket.data.userId || socket.id;

	  const alreadyInTournament = tournaments.some(t =>
      !t.finished && t.players.some(p => p.userId === userId)
    );
    if (alreadyInTournament) {
      console.log(`[tournament] ${userId} already in a tournament, ignoring join`);
      return;
    }

    const alreadyInQueue = queue.some(p => p.userId === userId);
    if (alreadyInQueue) {
      console.log(`[tournament] ${userId} already in queue, ignoring join`);
      socket.emit('tournament:waiting', { queueLength: queue.length });
      return;
    }

    console.log(`[tournament] Player joined queue: ${userId} (socket: ${socket.id}), queue size: ${queue.length + 1}`);
    addToQueue({ userId, socketId: socket.id, socket });

    if (queue.length < 4) {
      socket.emit('tournament:waiting', { queueLength: queue.length });
      return;
    }

    console.log(`[tournament] 4 players! Creating tournament...`);
    try {
      const tournament = await createTournament(queue.splice(0, 4));
      if (!tournament) return;
      notifyDemiFinals(io, tournament);
    } catch (err) {
      console.error('[tournament] Error creating tournament:', err);
    }
  });

  socket.on('tournament:make-move', ({
    tournamentId,
    matchId,
    column,
  }: {
      tournamentId: string;
      matchId: string;
      column: number;
    }) => {
      const userId = socket.data.userId || socket.id;
      makeMoveForTournament(io, tournamentId, matchId, userId, column);
  });


	socket.on('game:tie', async ({ tournamentId, matchId }: { tournamentId: string; matchId: string }) => {
		const tournament = await prisma.tournament.findUnique({
			where: { id: tournamentId },
			include: { matches: true }
		});
		if (!tournament) return;

		const match = tournament.matches.find(m => m.id === matchId);
		if (!match) return;

		const winnerId = match.player1Id;

		if (match.round === 1) {
			await prisma.tournamentMatch.update({
				where: { id: matchId },
				data: { winnerId }
			});
			io.to(matchId).emit('game:winner', { winner: 1, waitingFinal: true });
		} else {
			await prisma.tournament.update({
				where: { id: tournamentId },
				data: { status: 'COMPLETED', winnerId }
			});
			await prisma.tournamentMatch.update({
				where: { id: matchId },
				data: { winnerId }
			});
			io.to(tournamentId).emit('tournament:finished', { tournamentId, winnerUserId: winnerId });
		}
	});

  socket.on("tournament:leave", () => {
    const userId = socket.data.userId || socket.id;
    console.log("[tournament] Player left:", userId);
    removeFromQueue(socket.id);
    handlePlayerLeft(io, socket.id);
  });

  socket.on("disconnect", () => {
    const userId = socket.data.userId || socket.id;
    console.log("[tournament] Player disconnected:", userId);
    removeFromQueue(socket.id);
    handlePlayerLeft(io, socket.id);
  });
}