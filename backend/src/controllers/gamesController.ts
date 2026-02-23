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

    const game = await prisma.game.findUnique({ where: { id } });
    if (!game) return res.status(404).json({ error: 'Game not found' });
    if (game.status !== 'PLAYING') return res.status(400).json({ error: 'Game not active' });

    res.json({ success: true });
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
      orderBy: { createdAt: 'desc' },
      take: 50
    });

    res.json(games);
  } catch (err) {
    res.status(500).json({ error: 'Failed to get games' });
  }
};
