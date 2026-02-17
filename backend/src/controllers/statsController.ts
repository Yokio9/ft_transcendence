import { Request, Response } from 'express';
import { prisma } from '../lib/prisma';

export const getUserStats = async (req: Request, res: Response) => {
  try {
    const userId = req.params.userId;

	const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { winStreak: true }
    });
    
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
      winrate: winrate.toFixed(2),
	  winStreak: user?.winStreak ?? 0
    });
  } catch (err) {
    console.log('error getting stats', err);
    res.status(500).json({ error: 'failed' });
  }
};

export const getLeaderboard = async (req: Request, res: Response) => {
  try {
    const users = await prisma.user.findMany({
      select: {
        id: true,
        username: true,
        avatarUrl: true,
        gamesWon: {
          where: { status: 'FINISHED' }
        }
      }
    });

    const leaderboard = users.map(user => ({
      userId: user.id,
      username: user.username,
      avatar: user.avatarUrl,
      wins: user.gamesWon.length
    }));

    leaderboard.sort((a, b) => b.wins - a.wins);

    const top10 = leaderboard.slice(0, 10);
    
    console.log('leaderboard:', top10);

    res.json(top10);
  } catch (err) {
    console.log('leaderboard error:', err);
    res.json([]);
  }
};
