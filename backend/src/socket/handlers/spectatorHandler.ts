import { Server, Socket } from "socket.io";
import { findGame, games } from '../utils/onlineGame';

export function setupSpectatorHandlers(io: Server, socket: Socket) {

  socket.on("game:list-games", () => {
      const list = games.map(g => ({
        gameId: g.id,
      }));
      socket.emit("game:games-list", list);
    });

    socket.on("game:spectate", ({ gameId }: { gameId: string }) => {
      const game = findGame(gameId);
      if (!game) {
        socket.emit("game:spectate-error", { message: "Partie introuvable" });
        return;
      }

      socket.join(gameId);

      const currentPlayerNumber =
        game.currentPlayer.socketId === game.p1.socketId ? 1 : 2;

      socket.emit("game:spectate-start", {
        board: game.board,
        currentPlayer: currentPlayerNumber,
      });
    });

    socket.on("game:spectate-leave", ({ gameId }: { gameId: string }) => {
      socket.leave(gameId);
    });
}