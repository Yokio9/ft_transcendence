import { Server, Socket } from "socket.io";
import {
  addToQueue,
  removeFromQueue,
  createTournament,
  setMatchWinner,
  startDemiFinals,
  startFinal,
  tournaments,
  removeTournament,
  queue,
} from "../utils/tournament";
import { makeMoveForTournament } from "../utils/tournament";


export function setupTournamentHandlers(io: Server, socket: Socket) {

  socket.on("tournament:join", ({ userId }) => {
    addToQueue({ userId, socketId: socket.id, socket });

    console.log("Player joined tournament queue:", userId);

    const tournament = createTournament();
	if (!tournament) {
      socket.emit("tournament:waiting", { queueLength: queue.length });
      return;
	}

	startDemiFinals(io, tournament);
  });

  socket.on("tournament:make-move", ({ tournamentId, matchId, column, playerId }) => {
    makeMoveForTournament(io, tournamentId, matchId, playerId, column);
  });

  socket.on("tournament:leave", () => {
    removeFromQueue(socket.id);
  });

  socket.on("disconnect", () => {
    removeFromQueue(socket.id);
  });
}
