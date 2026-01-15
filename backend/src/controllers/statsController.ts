import { Request, Response } from 'express';
import { prisma } from '../lib/prisma';

export const getUserStats = async (req: Request, res: Response) => {
  try {
    const userId = req.params.userId;
    
    const games = await prisma.game.findMany({
      where: {
        OR: [
          { player1Id: userId },
          { player2Id: userId }
        ],
        status: 'FINISHED'
      }
    });

    console.log('found games:', games.length);
    
    let wins = 0;
    let losses = 0;
    
    games.forEach(game => {
      if (game.winnerId === userId) {
        wins++;
      } else if (game.winnerId) {
        losses++;
      }
    });

    const totalGames = games.length;
    const winrate = totalGames > 0 ? (wins / totalGames) * 100 : 0;

    res.json({
      wins,
      losses,
      total: totalGames,
      winrate: winrate.toFixed(2)
    });
  } catch (err) {
    console.log('error getting stats', err);
    res.status(500).json({ error: 'failed' });
  }
};

export const getLeaderboard = async (req: Request, res: Response) => {
  res.json({ message: 'not done yet' });
};
