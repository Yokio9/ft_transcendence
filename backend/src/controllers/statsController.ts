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
        status: 'FINISHED',
        player2Id: { not: null }
      },
      orderBy: [{ finishedAt: 'desc' }, { createdAt: 'desc' }]
    });

    let wins = 0;
    let losses = 0;
    let draws = 0;

    games.forEach(game => {
      if (game.winnerId === userId) {
        wins++;
      } else if (game.winnerId) {
        losses++;
      } else {
        draws++;
      }
    });

    let winstreak = 0;
    for (const game of games) {
      if (game.winnerId === userId) {
        winstreak++;
      } else {
        break;
      }
    }

    const totalGames = wins + losses + draws;
    const winrate = totalGames > 0 ? (wins / totalGames) * 100 : 0;

    res.json({
      wins,
      losses,
      draws,
      total: totalGames,
      winrate: winrate.toFixed(2),
      winstreak
    });
  } catch (err) {
    res.status(500).json({ error: 'failed' });
  }
};

export const getLeaderboard = async (req: Request, res: Response) => {
  try {
    const users = await prisma.user.findMany({
      select: {
        id: true,
        username: true,
        avatarUrl: true
      }
    });

    const leaderboard = await Promise.all(
      users.map(async (user) => {
        const [wins, totalGames] = await Promise.all([
          prisma.game.count({
            where: { winnerId: user.id, status: 'FINISHED' }
          }),
          prisma.game.count({
            where: {
              status: 'FINISHED',
              OR: [{ player1Id: user.id }, { player2Id: user.id }]
            }
          })
        ]);

        const winrate = totalGames > 0 ? Number(((wins / totalGames) * 100).toFixed(2)) : 0;

        return {
          userId: user.id,
          username: user.username,
          avatar: user.avatarUrl,
          wins,
          winrate
        };
      })
    );

    leaderboard.sort((a, b) => b.wins - a.wins);

    const top10 = leaderboard.slice(0, 10);

    res.json(top10);
  } catch (err) {
    res.json([]);
  }
};
