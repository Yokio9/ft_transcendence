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
} from "../utils/tournament";

export function setupTournamentHandlers(io: Server, socket: Socket) {

  socket.on("tournament:join", ({ userId }) => {
    addToQueue({
      userId,
      socketId: socket.id,
      socket
    });

    console.log("Player joined tournament queue:", userId);

    const tournament = createTournament();

    if (tournament) {
      startDemiFinals(io, tournament);
    }
  });


  socket.on("tournament:leave", () => {
    removeFromQueue(socket.id);
  });


  socket.on("game:finished", ({ tournamentId, matchId, winnerUserId }) => {

	const tournament = tournaments.find(t => t.id === tournamentId);
    if (!tournament) return;

    const winner =
      tournament.players.find(p => p.userId === winnerUserId);
    if (!winner) return;

    setMatchWinner(tournamentId, matchId, winner);

    if (tournament.state === 'FINAL' && tournament.final && !tournament.finalStarted) {
      tournament.finalStarted = true;
	  startFinal(io, tournament);
    }

    if (tournament.state === 'DONE' && tournament.final?.winner) {
	  tournament.players.forEach(player => {
		  io.to(player.socketId).emit("tournament:finished", {
	  	  tournamentId,
		  winnerUserId: tournament.final!.winner!.userId
		  });
		});
    }

	removeTournament(tournamentId);
  });

  socket.on("disconnect", () => {
    removeFromQueue(socket.id);
  });
}
