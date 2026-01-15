import { Request, Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import { prisma } from '../lib/prisma';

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
