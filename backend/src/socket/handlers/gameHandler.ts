import { Server, Socket } from "socket.io";
import {
  addToQueue,
  removeFromQueue,
  tryCreateGame,
  findGameBySocket,
  removeGame,
	findGame,
  isBoardFull,
} from "../utils/onlineGame";
import { prisma } from '../../lib/prisma';
import { checkWinner } from "../utils/winLogic";
import { placePiece } from '../utils/onlineGame';


export function setupGameHandlers(io: Server, socket: Socket) {

  socket.on("game:join-queue", async () => {

    const user = await prisma.user.findUnique({
      where: { id: socket.data.userId },
      select: { username: true }
    })

	  if (!user) return;

    addToQueue({
      userId: socket.data.userId,
      socketId: socket.id,
      socket,
      username: user.username
    });

    const game = tryCreateGame();
    if (!game) return;

    game.p1.socket.join(game.id);
    game.p2.socket.join(game.id);

    game.p1.socket.emit("game:matched", {
      gameId: game.id,
      playerNumber: 1,
      player1Id: game.p1.userId,
      player2Id: game.p2.userId
    });

    game.p2.socket.emit("game:matched", {
      gameId: game.id,
      playerNumber: 2,
      player1Id: game.p1.userId,
      player2Id: game.p2.userId
    });

    console.log("Game started:", game.id);

    await prisma.game.create({
      data: {
        id: game.id,
        player1Id: game.p1.userId,
        player2Id: game.p2.userId,
        boardState: game.board,
        status: 'PLAYING',
        createdAt: new Date()
      }
    });
  });

  socket.on("game:leave", async () => {
    removeFromQueue(socket.id);

    const game = findGameBySocket(socket.id);
    if (!game) return;

    const winnerId = game.p1.socketId === socket.id ? game.p2.userId : game.p1.userId;

    await prisma.game.update({
      where: { id: game.id },
      data: {
        status: 'FINISHED',
        winnerId,
        finishedAt: new Date()
      }
    });

    socket.to(game.id).emit("game:player_left");
    removeGame(game.id);
  });

  socket.on("game:make-move", async ({ column }: { column: number }) => {

    const game = findGameBySocket(socket.id);
    if (!game) return;

    const playerNumber = game.p1.socketId === socket.id ? 1 : 2;
    if (game.currentPlayer.socketId !== socket.id) {
      console.log("Not your turn");
      return;
    }

    let rowPlaced = placePiece(game.board, column, playerNumber);
    if (rowPlaced === -1) return;

    await prisma.game.update({
      where: { id: game.id },
      data: { boardState: game.board }
    });

    const isWinner = checkWinner(game.board, column, rowPlaced, playerNumber);

    if (isWinner) {
      io.to(game.id).emit("game:move", {
        board: game.board,
        currentPlayer: null
      });
      io.to(game.id).emit("game:winner", {
        winner: playerNumber
      });
      const winnerId = playerNumber === 1 ? game.p1.userId : game.p2.userId;

      await prisma.game.update({
        where: { id: game.id },
        data: {
          winnerId: winnerId,
          status: 'FINISHED',
          finishedAt: new Date()
		    }
      });

      removeGame(game.id);
      return;
    }

    if (isBoardFull(game.board)) {
      io.to(game.id).emit("game:move", {
        board: game.board,
        currentPlayer: null
      });
      io.to(game.id).emit("game:draw");

      await prisma.game.update({
        where: { id: game.id },
        data: { status: 'FINISHED', finishedAt: new Date() }
      });

      removeGame(game.id);
      return;
    }

    game.currentPlayer =
      game.currentPlayer.socketId === game.p1.socketId
        ? game.p2
        : game.p1;
    const nextPlayerNumber = game.currentPlayer.socketId === game.p1.socketId ? 1 : 2;
    io.to(game.id).emit("game:move", {
      board: game.board,
      currentPlayer: nextPlayerNumber
    });
  });

	socket.on('game:tie', async ({ gameId }: { gameId: string }) => {
    const game = findGame(gameId);
    if (!game) return;

    io.to(game.id).emit("game:winner", {
      winner: 3
    });

    await prisma.game.update({
      where: { id: game.id },
      data: {
        status: 'FINISHED',
        finishedAt: new Date()
      }
    });

    removeGame(game.id);
  });

  socket.on("disconnect", async () => {
    removeFromQueue(socket.id);

    const game = findGameBySocket(socket.id);
    if (!game) return;

    const winnerId = game.p1.socketId === socket.id ? game.p2.userId : game.p1.userId;

    await prisma.game.update({
      where: { id: game.id },
      data: {
        status: 'FINISHED',
        winnerId,
        finishedAt: new Date()
      }
    });

    socket.to(game.id).emit("game:player_left");
    removeGame(game.id);
  });
}
