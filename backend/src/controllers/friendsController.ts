import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import { prisma } from '../lib/prisma';

export const getFriends = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user!.userId;

    const friendships = await prisma.friendship.findMany({
      where: {
        OR: [
          { userId, status: 'ACCEPTED' },
          { friendId: userId, status: 'ACCEPTED' }
        ]
      },
      include: {
        user: { select: { id: true, username: true, avatarUrl: true } },
        friend: { select: { id: true, username: true, avatarUrl: true } }
      }
    });

    const friends = friendships.map(f => 
      f.userId === userId ? f.friend : f.user
    );

    res.json(friends);
  } catch (err) {
    res.status(500).json({ error: 'Failed to get friends' });
  }
};

export const sendFriendRequest = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user!.userId;
    const friendId = req.params.userId;

    if (userId === friendId) {
      return res.status(400).json({ error: 'Cannot add yourself' });
    }

    const existing = await prisma.friendship.findFirst({
      where: {
        OR: [
          { userId, friendId },
          { userId: friendId, friendId: userId }
        ]
      }
    });

    if (existing) {
      return res.status(400).json({ error: 'Request already exists' });
    }

    const friendship = await prisma.friendship.create({
      data: { userId, friendId }
    });

    res.status(201).json(friendship);
  } catch (err) {
    res.status(500).json({ error: 'Failed to send request' });
  }
};
