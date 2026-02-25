import { Request, Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import { prisma } from '../lib/prisma';
import { addPlayerToQueue, removePlayerFromQueue, findMatch } from '../utils/matchmaking';
import { checkWinner } from '../socket/utils/winLogic';

const BOARD_ROWS = 6;
const BOARD_COLS = 7;

const createEmptyBoard = (): number[][] =>
  Array.from({ length: BOARD_ROWS }, () => Array(BOARD_COLS).fill(0));

const parseBoardState = (boardState: unknown): number[][] => {
  if (!Array.isArray(boardState) || boardState.length !== BOARD_ROWS) {
    return createEmptyBoard();
  }

  const isValid = boardState.every(
    (row) =>
      Array.isArray(row) &&
      row.length === BOARD_COLS &&
      row.every((cell) => cell === 0 || cell === 1 || cell === 2)
  );

  if (!isValid) {
    return createEmptyBoard();
  }

  const typedBoard = boardState as number[][];
  return typedBoard.map((row) => [...row]);
};

const countPieces = (board: number[][], player: 1 | 2): number => {
  let pieceCount = 0;

  for (const row of board) {
    for (const cell of row) {
      if (cell === player) {
        pieceCount += 1;
      }
    }
  }

  return pieceCount;
};

const dropPiece = (board: number[][], column: number, player: 1 | 2): number => {
  for (let row = BOARD_ROWS - 1; row >= 0; row--) {
    if (board[row][column] === 0) {
      board[row][column] = player;
      return row;
    }
  }
  return -1;
};

export const createGame = async (req: AuthRequest, res: Response) => {
  try {
    const newGame = await prisma.game.create({
      data: {
        player1Id: req.user!.userId,
        status: 'WAITING',
        boardState: []
      }
    });
    res.json(newGame);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create game' });
  }
};

export const getGameById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const game = await prisma.game.findUnique({ where: { id } });
    if (!game) return res.status(404).json({ error: 'Game not found' });
    res.json(game);
  } catch (err) {
    res.status(500).json({ error: 'Failed to get game' });
  }
};

export const joinGame = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const userId = req.user!.userId;

    const game = await prisma.game.findUnique({ where: { id } });
    if (!game) return res.status(404).json({ error: 'Game not found' });
    if (game.player1Id === userId) return res.status(400).json({ error: 'Cannot join your own game' });
    if (game.status !== 'WAITING') return res.status(400).json({ error: 'Game not joinable' });
    if (game.player2Id) return res.status(400).json({ error: 'Game full' });

    const updatedGame = await prisma.game.update({
      where: { id },
      data: { 
        player2Id: userId,
        status: 'PLAYING'
      }
    });

    res.json(updatedGame);
  } catch (err) {
    res.status(500).json({ error: 'Failed to join game' });
  }
};

export const makeMove = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const requesterId = req.user!.userId;
    const column = Number(req.body.column);
    if (!Number.isInteger(column) || column < 0 || column >= BOARD_COLS) {
      return res.status(400).json({ error: 'Invalid column' });
    }

    const game = await prisma.game.findUnique({ where: { id } });
    if (!game) return res.status(404).json({ error: 'Game not found' });
    if (game.status !== 'PLAYING') return res.status(400).json({ error: 'Game not active' });
    if (!game.player2Id) return res.status(400).json({ error: 'Missing second player' });
    if (requesterId !== game.player1Id && requesterId !== game.player2Id) {
      return res.status(403).json({ error: 'Not allowed to play this game' });
    }

    const board = parseBoardState(game.boardState);
    const player: 1 | 2 = requesterId === game.player1Id ? 1 : 2;
    const p1Count = countPieces(board, 1);
    const p2Count = countPieces(board, 2);
    if (Math.abs(p1Count - p2Count) > 1) {
      return res.status(409).json({ error: 'Corrupted board state' });
    }

    let expectedPlayer: 1 | 2 = 1;
    if (p1Count > p2Count) {
      expectedPlayer = 2;
    }
    if (player !== expectedPlayer) {
      return res.status(400).json({ error: 'Not your turn' });
    }

    const row = dropPiece(board, column, player);
    if (row === -1) return res.status(400).json({ error: 'Column is full' });

    const hasWinner = checkWinner(board, column, row, player);
    const isDraw = !hasWinner && board[0].every((cell) => cell !== 0);
    const gameFinished = hasWinner || isDraw;

    const updateData: {
      boardState: number[][];
      status?: 'FINISHED';
      winnerId?: string | null;
      finishedAt?: Date;
    } = { boardState: board };

    if (gameFinished) {
      updateData.status = 'FINISHED';
      updateData.winnerId = hasWinner ? requesterId : null;
      updateData.finishedAt = new Date();
    }

    const updatedGame = await prisma.game.update({
      where: { id },
      data: updateData,
    });

    let nextPlayer: 1 | 2 | null = null;
    if (!gameFinished) {
      if (expectedPlayer === 1) {
        nextPlayer = 2;
      } else {
        nextPlayer = 1;
      }
    }

    return res.json({
      game: updatedGame,
      move: { column, row, player },
      nextPlayer,
      winnerId: hasWinner ? requesterId : null,
      isDraw,
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to make move' });
  }
};

export const matchmakeGame = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user!.userId;
    removePlayerFromQueue(userId);
    const opponentId = findMatch(userId);

    if (opponentId) {
      const newGame = await prisma.game.create({
        data: {
          player1Id: userId,
          player2Id: opponentId,
          status: 'PLAYING',
          boardState: []
        }
      });
      return res.json({ message: 'Match found', gameId: newGame.id });
    } else {
      addPlayerToQueue(userId);
      return res.json({ message: 'waiting' });
    }
  } catch (err) {
    res.status(500).json({ error: 'matchmaking fail' });
  }
};

export const cancelMatchmaking = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user!.userId;
    removePlayerFromQueue(userId);
    res.json({ message: 'cancelled' });
  } catch (err) {
    res.status(500).json({ error: 'failed' });
  }
};

export const endGame = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const requesterId = req.user!.userId;
    const winnerId = typeof req.body.winnerId === 'string' ? req.body.winnerId : null;

    const game = await prisma.game.findUnique({ where: { id } });
    if (!game) return res.status(404).json({ error: 'Game not found' });
    if (game.status !== 'PLAYING') return res.status(400).json({ error: 'Game not active' });
    if (requesterId !== game.player1Id && requesterId !== game.player2Id) {
      return res.status(403).json({ error: 'Not allowed to end this game' });
    }

    const validWinners = [game.player1Id, game.player2Id].filter(Boolean);
    if (winnerId && !validWinners.includes(winnerId)) {
      return res.status(400).json({ error: 'Invalid winnerId for this game' });
    }

    const updated = await prisma.game.update({
      where: { id },
      data: {
        status: 'FINISHED',
        winnerId,
        finishedAt: new Date()
      }
    });

    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: 'Failed to end game' });
  }
};

export const getUserGames = async (req: AuthRequest, res: Response) => {
  try {
    const { userId } = req.params;

    const games = await prisma.game.findMany({
      where: {
        OR: [{ player1Id: userId }, { player2Id: userId }]
      },
      include: {
        player1: { select: { id: true, username: true, avatarUrl: true } },
        player2: { select: { id: true, username: true, avatarUrl: true } },
        winner: { select: { id: true, username: true, avatarUrl: true } }
      },
      orderBy: { createdAt: 'desc' },
      take: 50
    });

    res.json(games);
  } catch (err) {
    res.status(500).json({ error: 'Failed to get games' });
  }
};
