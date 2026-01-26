import { Server, Socket } from "socket.io";
import {
  addToQueue,
  removeFromQueue,
  tryCreateGame,
  findGameBySocket,
  removeGame,
  Game
} from "../utils/onlineGame";
import { checkWinner } from "../utils/winLogic";
import { prisma } from "../../lib/prisma";

export function setupGameHandlers(io: Server, socket: Socket) {

  socket.on("game:join-queue", () => {
    addToQueue({
      userId: socket.data.userId,
      socketId: socket.id,
      socket
    });

    const game = tryCreateGame();
    if (!game) return;

    game.p1.socket.join(game.id);
    game.p2.socket.join(game.id);

    game.p1.socket.emit("game:matched", {
      gameId: game.id,
      playerNumber: 1
    });

    game.p2.socket.emit("game:matched", {
      gameId: game.id,
      playerNumber: 2
    });

    console.log("Game started:", game.id);
  });

  socket.on("game:make-move", async ({ column }: { column: number }) => {

    const game = findGameBySocket(socket.id);
    if (!game) return;

    const playerNumber =
      game.p1.socketId === socket.id ? 1 : 2;

    if (game.currentPlayer.socketId !== socket.id) {
      console.log("Not your turn");
      return;
    }

    let rowPlaced = -1;

    for (let row = 5; row >= 0; row--) {
      if (game.board[row][column] === 0) {
        game.board[row][column] = playerNumber;
        rowPlaced = row;
        break;
      }
    }

    if (rowPlaced === -1) return;

    const isWinner = checkWinner(game.board, column, rowPlaced, playerNumber);

    if (isWinner) {
      io.to(game.id).emit("game:move", {
        board: game.board,
        currentPlayer: null
      });

      io.to(game.id).emit("game:winner", {
        winner: playerNumber
      });

      const winnerId =
        playerNumber === 1 ? game.p1.userId : game.p2.userId;
      const loserId =
        playerNumber === 1 ? game.p2.userId : game.p1.userId;

      await prisma.game.create({
        data: {
          player1Id: game.p1.userId,
          player2Id: game.p2.userId,
          winnerId,
          status: "FINISHED"
        }
      });

      await prisma.user.update({
        where: { id: winnerId },
        data: { winStreak: { increment: 1 } }
      });

      await prisma.user.update({
        where: { id: loserId },
        data: { winStreak: 0 }
      });

      removeGame(game.id);
      return;
    }

    game.currentPlayer =
      game.currentPlayer.socketId === game.p1.socketId
        ? game.p2
        : game.p1;

    io.to(game.id).emit("game:move", {
      board: game.board,
      currentPlayer: game.currentPlayer.userId
    });
  });


  socket.on("disconnect", () => {
    removeFromQueue(socket.id);

    const game = findGameBySocket(socket.id);
    if (!game) return;

    socket.to(game.id).emit("game:player_left");
    removeGame(game.id);
  });
}
