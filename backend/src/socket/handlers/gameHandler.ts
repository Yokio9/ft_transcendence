import { Server, Socket } from "socket.io";
import {
  addPlayerToQueue,
  removePlayerFromQueue,
  findMatch,
  createGame,
  getGame,
  deleteGame
} from "../utils/rooms";
import { checkWinner } from "../utils/winLogic";
import { prisma } from "../../lib/prisma";


export function setupGameHandlers(io: Server, socket: Socket) {

  socket.on("game:join-queue", () => {
    console.log("Player joined queue :", socket.id);

    const opponent = findMatch(socket.id);

    if (opponent) {
      const gameId = createGame(opponent.socketId, socket.id, opponent.userId, socket.data.userId);

      opponent.socket.join(gameId);
      socket.join(gameId);

      opponent.socket.emit("game:matched", {gameId, playerNumber: 1});
      socket.emit("game:matched", {gameId, playerNumber: 2});

      console.log("Game started :", gameId);
    }
    else {
      addPlayerToQueue(socket.data.userId, socket.id, socket);
      console.log("Waiting for opponent...");
    }
  });


  socket.on("game:make-move", async (data: { column: number }) => {

    const column = data.column;
    const result = getGame(socket.id);

    if (!result) {
      console.log("Game not found");
      return;
    }

    const game = result.game;
    const gameId = result.gameId;

    const playerNumber =
      game.player1 === socket.id ? 1 : 2;

    if (playerNumber !== game.currentPlayer) {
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

    if (rowPlaced === -1) {
      console.log("Column full");
      return;
    }

    const winner = checkWinner(game.board, column, rowPlaced, playerNumber);

    if (winner) {
      io.to(gameId).emit("game:move", {
        board: game.board,
        currentPlayer: game.currentPlayer
      });

      io.to(gameId).emit("game:winner", {
        winner: playerNumber
      });

      const winnerId = playerNumber === 1 ? game.player1UserId : game.player2UserId;
      const loserId = playerNumber === 1 ? game.player2UserId : game.player1UserId;

      await prisma.game.create({
        data: {
          player1Id: game.player1UserId,
          player2Id: game.player2UserId,
          winnerId: winnerId,
          status: 'FINISHED',
        }
      });

      await prisma.user.update({
        where: { id: winnerId },
        data: {
          winStreak: { increment: 1 },
        }
      });

      await prisma.user.update({
        where: { id: loserId },
        data: {
          winStreak: 0,
        }
      });

      deleteGame(gameId);
      return;
    }

    game.currentPlayer = game.currentPlayer === 1 ? 2 : 1;

    io.to(gameId).emit("game:move", {
      board: game.board,
      currentPlayer: game.currentPlayer
    });
  });


  socket.on("disconnect", () => {
    console.log("Player disconnected :", socket.id);

    removePlayerFromQueue(socket.id);
    const result = getGame(socket.id);

    if (result) {
      socket.to(result.gameId).emit("game:player_left");
      deleteGame(result.gameId);
    }
  });
}
