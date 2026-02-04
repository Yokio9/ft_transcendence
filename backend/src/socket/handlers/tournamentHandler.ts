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


export function setupTournamentHandlers(io: Server, socket: Socket) {

  socket.on('tournament:join', () => {
    const userId = (socket.data.userId as string) || socket.id;
    addToQueue({ userId, socketId: socket.id, socket });

    console.log("Player joined tournament queue:", userId);

    const tournament = createTournament();
    if (!tournament) {
      socket.emit('tournament:waiting', { queueLength: queue.length });
      console.log(`[tournament] En attente de joueurs... ${queue.length}/4`);
      console.log(`[tournament] queue = ${queue.map(p => p.userId).join(', ')}`); // DEBUG
      return;
    }
	else {
	  console.log(`[tournament] created ${tournament.id} players = ${tournament.players.map(p => p.userId).join(', ')}`);
	  setTimeout(() => notifyDemiFinals(io, tournament), 100);
	}
  });

  socket.on('tournament:make-move', ({ tournamentId, matchId, column }: { tournamentId: string; matchId: string; column: number }) => {
      const userId = (socket.data.userId as string) || socket.id;
      makeMoveForTournament(io, tournamentId, matchId, userId, column);
    }
  );

  socket.on("tournament:leave", () => {
    removeFromQueue(socket.id);
  });

  socket.on("disconnect", () => {
    removeFromQueue(socket.id);
	handlePlayerLeft(io, socket.id);
  });
}
