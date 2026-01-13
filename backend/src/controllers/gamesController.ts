import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import { prisma } from '../lib/prisma';

export const createGame = async (req: AuthRequest, res: Response) => {
  try {
    const game = await prisma.game.create({
      data: {
        player1Id: req.user!.userId,
        status: 'WAITING',
        boardState: JSON.stringify(Array(6).fill(Array(7).fill(0)))
      },
      include: {
        player1: { select: { id: true, username: true, avatarUrl: true } }
      }
    });

    res.json(game);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create game' });
  }
};

export const getGame = async (req: AuthRequest, res: Response) => {
  try {
    const game = await prisma.game.findUnique({
      where: { id: req.params.id },
      include: {
        player1: { select: { id: true, username: true, avatarUrl: true } },
        player2: { select: { id: true, username: true, avatarUrl: true } },
        winner: { select: { id: true, username: true } }
      }
    });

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
    if (game.status !== 'WAITING') {
      return res.status(400).json({ error: 'Game already started' });
    }
    if (game.player1Id === userId) {
      return res.status(400).json({ error: 'Cannot join your own game' });
    }

    const updated = await prisma.game.update({
      where: { id },
      data: {
        player2Id: userId,
        status: 'PLAYING',
        startedAt: new Date()
      },
      include: {
        player1: { select: { id: true, username: true, avatarUrl: true } },
        player2: { select: { id: true, username: true, avatarUrl: true } }
      }
    });

    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: 'Failed to join game' });
  }
};

