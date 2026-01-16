import { Server, Socket } from 'socket.io';

export const setupGameHandlers = (io: Server, socket: Socket) => {
  // Join a game room
  socket.on('game:join', (gameId: string) => {
    socket.join(`game:${gameId}`);
    console.log(`User ${socket.data.userId} joined game ${gameId}`);
    
    // Notify other player in the room
    socket.to(`game:${gameId}`).emit('game:player_joined', {
      userId: socket.data.userId
    });
  });

  // Leave a game room
  socket.on('game:leave', (gameId: string) => {
    socket.leave(`game:${gameId}`);

    socket.to(`game:${gameId}`).emit('game:player_left', {
      userId: socket.data.userId
    });
  });

  // Make a move (coordinates sent from the frontend)
  socket.on('game:move', async (data: { gameId: string; column: number }) => {
    const { gameId, column } = data;
    
    // Here call backend logic to validate and save the move

    socket.to(`game:${gameId}`).emit('game:move_made', {
      userId: socket.data.userId,
      column,
      timestamp: new Date()
    });
  });

    socket.on('disconnect', () => {
      console.log(`User ${socket.data.userId} disconnected`);
  
      // Notify the other player in all game rooms
      socket.rooms.forEach(room => {
        if (room.startsWith('game:')) {
          socket.to(room).emit('game:player_left', {
            userId: socket.data.userId
          });
        }
      });
    });
  };
