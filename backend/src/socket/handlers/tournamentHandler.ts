import { Server, Socket } from "socket.io";
import {
  addToQueue,
  removeFromQueue,
  createTournament,
  notifyDemiFinals,
  makeMoveForTournament,
  handlePlayerLeft,
  queue,
} from "../utils/tournamentGame";
import { prisma } from "../../lib/prisma";


export function setupTournamentHandlers(io: Server, socket: Socket) {

  socket.on('tournament:join', async () => {
    const userId = socket.data.userId || socket.id;
    addToQueue({ userId, socketId: socket.id, socket });
    if (queue.length < 4) {
      socket.emit('tournament:waiting', { queueLength: queue.length });
      return;
    }
    const tournament = await createTournament(queue.splice(0, 4));
    if (!tournament) return;
  
    notifyDemiFinals(io, tournament);
  });

  socket.on('tournament:make-move', ({ tournamentId, matchId, column }: { tournamentId: string; matchId: string; column: number }) => {
      const userId = socket.data.userId || socket.id;
      makeMoveForTournament(io, tournamentId, matchId, userId, column);
    }
  );

  socket.on("tournament:leave", () => {
    console.log("[tournament] Player left:", socket.id);
    removeFromQueue(socket.id);
    handlePlayerLeft(io, socket.id);
  });

  socket.on("disconnect", () => {
    console.log("[tournament] Player disconnected:", socket.id);
    removeFromQueue(socket.id);
    handlePlayerLeft(io, socket.id);
  });
}
