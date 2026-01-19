import { Server, Socket } from 'socket.io';
import { 
  addPlayerToQueue, 
  removePlayerFromQueue, 
  findMatch,
  createGame,
  getGame,
  deleteGame 
} from '../utils/rooms';
import { checkWinner } from '../utils/connect4';

export const setupGameHandlers = (io: Server, socket: Socket) => {
  
  socket.on('game:join-queue', () => {
    const userId = socket.data.userId || socket.id;
    console.log(`Player ${socket.id} joining queue`);

    const opponent = findMatch(socket.id);
    
    if (opponent) {
      const gameId = createGame(opponent.socketId, socket.id);

      opponent.socket.join(gameId);
      socket.join(gameId);

      opponent.socket.emit('game:matched', { gameId, playerNumber: 1 });
      socket.emit('game:matched', { gameId, playerNumber: 2 });

      console.log(`Game ${gameId} started between ${opponent.socketId} and ${socket.id}`);
    } else {
      addPlayerToQueue(userId, socket.id, socket);
      console.log(`Player ${socket.id} waiting for opponent`);
    }
  });

  socket.on('game:make-move', (data: { column: number }) => {
    const { column } = data;
    
    const result = getGame(socket.id);
    if (!result) {
      console.log('Game not found for player', socket.id);
      return;
    }

    const { gameId, game } = result;

    const playerNumber = game.player1 === socket.id ? 1 : 2;
    if (playerNumber !== game.currentPlayer) {
      console.log('Not your turn!');
      return;
    }

    let placed = false;
    let placedRow = -1;
    for (let row = 5; row >= 0; row--) {
      if (game.board[row][column] === 0) {
        game.board[row][column] = playerNumber;
        placed = true;
        placedRow = row;
        break;
      }
    }

    if (!placed) {
      console.log('Column full!');
      return;
    }

    const hasWon = checkWinner(game.board, column, placedRow, playerNumber);
    
    if (hasWon) {
      io.to(gameId).emit('game:move', {
        board: game.board,
        currentPlayer: game.currentPlayer
      });
      io.to(gameId).emit('game:winner', { winner: playerNumber });
      deleteGame(gameId);
      return;
    }

    game.currentPlayer = game.currentPlayer === 1 ? 2 : 1;

    io.to(gameId).emit('game:move', {
      board: game.board,
      currentPlayer: game.currentPlayer
    });
  });

  socket.on('disconnect', () => {
    console.log(`User ${socket.id} disconnected`);
    
    removePlayerFromQueue(socket.id);

    const result = getGame(socket.id);
    if (result) {
      socket.to(result.gameId).emit('game:player_left');
      deleteGame(result.gameId);
    }
  });
};