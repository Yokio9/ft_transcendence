import { Request, Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import { prisma } from '../lib/prisma';
import { addPlayerToQueue, removePlayerFromQueue, findMatch } from '../utils/matchmaking';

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
    const { column } = req.body;
    const userId = req.user!.userId;

    const game = await prisma.game.findUnique({ where: { id } });
    if (!game) return res.status(404).json({ error: 'Game not found' });
    if (game.status !== 'PLAYING') return res.status(400).json({ error: 'Game not active' });

    // TODO: validate move
    console.log('move:', column, userId);

    res.json({ message: 'Move made' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to make move' });
  }
};

export const matchmakeGame = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user!.userId;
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
    const { winnerId } = req.body;

    const game = await prisma.game.findUnique({ where: { id } });
    if (!game) return res.status(404).json({ error: 'Game not found' });
    if (game.status !== 'PLAYING') return res.status(400).json({ error: 'Game not active' });

    const updated = await prisma.game.update({
      where: { id },
      data: {
        status: 'FINISHED',
        winnerId: winnerId || null,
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
      orderBy: { createdAt: 'desc' },
      take: 50
    });

    res.json(games);
  } catch (err) {
    res.status(500).json({ error: 'Failed to get games' });
  }
};
