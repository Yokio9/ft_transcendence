import { Server, Socket } from "socket.io";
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
import { prisma } from "../../lib/prisma";


export function setupTournamentHandlers(io: Server, socket: Socket) {

  socket.on('tournament:join', async () => {
    const userId = socket.data.userId || socket.id;
/*
	const alreadyInTournament = tournaments.some(t =>
		t.players.some(p => p.userId === userId)
	);
	if (alreadyInTournament) {
		console.log(`[tournament] ${userId} already in a tournament, ignoring join`);
		return;
	}*/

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

  socket.on('tournament:make-move', ({ tournamentId, matchId, column }: { tournamentId: string; matchId: string; column: number }) => {
      const userId = socket.data.userId || socket.id;
      makeMoveForTournament(io, tournamentId, matchId, userId, column);
    }
  );

  socket.on("tournament:leave", () => {
    console.log("[tournament] Player left:", socket.data.userId);
    removeFromQueue(socket.id);
    handlePlayerLeft(io, socket.id);
  });

  socket.on("disconnect", () => {
    console.log("[tournament] Player disconnected:", socket.data.userId);
    removeFromQueue(socket.id);
    handlePlayerLeft(io, socket.id);
  });
}
