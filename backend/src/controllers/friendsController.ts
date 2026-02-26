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
        user: { select: { id: true, username: true, avatarUrl: true, isOnline: true, lastSeenAt: true } },
        friend: { select: { id: true, username: true, avatarUrl: true, isOnline: true, lastSeenAt: true } }
      }
    });

    const friends = friendships.map(f => 
      f.userId === userId ? f.friend : f.user
    );

    const friendsWithStats = await Promise.all(
      friends.map(async (friend) => {
        const [wins, totalFinished] = await Promise.all([
          prisma.game.count({
            where: { winnerId: friend.id, status: 'FINISHED' }
          }),
          prisma.game.count({
            where: {
              status: 'FINISHED',
              OR: [{ player1Id: friend.id }, { player2Id: friend.id }]
            }
          })
        ]);

        return {
          ...friend,
          wins,
          losses: Math.max(0, totalFinished - wins)
        };
      })
    );

    res.json(friendsWithStats);
  } catch (err) {
    res.status(500).json({ error: 'Failed to get friends' });
  }
};

export const acceptRequest = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user!.userId;
    const requestId = req.params.id;

    const friendship = await prisma.friendship.findUnique({
      where: { id: requestId }
    });

    if (!friendship || friendship.friendId !== userId) {
      return res.status(404).json({ error: 'Request not found' });
    }

    const updated = await prisma.friendship.update({
      where: { id: requestId },
      data: { status: 'ACCEPTED' }
    });

    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: 'Failed to accept' });
  }
};

export const getPendingRequests = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user!.userId;

    const pending = await prisma.friendship.findMany({
      where: { friendId: userId, status: 'PENDING' },
      include: {
        user: { select: { id: true, username: true, avatarUrl: true } }
      }
    });

    const pendingWithStats = await Promise.all(
      pending.map(async (p) => {
        const [wins, totalFinished] = await Promise.all([
          prisma.game.count({
            where: { winnerId: p.user.id, status: 'FINISHED' }
          }),
          prisma.game.count({
            where: {
              status: 'FINISHED',
              OR: [{ player1Id: p.user.id }, { player2Id: p.user.id }]
            }
          })
        ]);

        return {
          id: p.id,
          user: {
            ...p.user,
            wins,
            losses: Math.max(0, totalFinished - wins)
          }
        };
      })
    );

    res.json(pendingWithStats);
  } catch (err) {
    res.status(500).json({ error: 'Failed to get pending' });
  }
};

export const removeFriend = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user!.userId;
    const friendId = req.params.userId;

    const deleted = await prisma.friendship.deleteMany({
      where: {
        OR: [
          { userId, friendId, status: 'ACCEPTED' },
          { userId: friendId, friendId: userId, status: 'ACCEPTED' }
        ]
      }
    });

    if (deleted.count === 0) {
      return res.status(404).json({ error: 'Not friends' });
    }

    res.json({ message: 'Removed' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to remove' });
  }
};

export const rejectRequest = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user!.userId;
    const requestId = req.params.id;

    const friendship = await prisma.friendship.findUnique({
      where: { id: requestId }
    });

    if (!friendship || friendship.friendId !== userId) {
      return res.status(404).json({ error: 'Request not found' });
    }

    await prisma.friendship.delete({ where: { id: requestId } });
    res.json({ message: 'Rejected' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to reject' });
  }
};

export const sendFriendRequest = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user!.userId;
    const friendId = req.params.userId;

    if (userId === friendId) {
      return res.status(400).json({ error: 'Cannot add yourself' });
    }

    const targetUser = await prisma.user.findUnique({
      where: { id: friendId },
      select: { id: true }
    });
    if (!targetUser) {
      return res.status(404).json({ error: 'User not found' });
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
