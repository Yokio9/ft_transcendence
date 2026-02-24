import { Request, Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import { prisma } from '../lib/prisma';

export const getMe = async (req: AuthRequest, res: Response) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user!.userId },
      select: { id: true, email: true, username: true, avatarUrl: true, isOnline: true, lastSeenAt: true, createdAt: true }
    });

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json(user);
  } catch (err) {
    res.status(500).json({ error: 'Failed to get user' });
  }
};

export const getUserById = async (req: Request, res: Response) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.params.id },
      select: { id: true, username: true, avatarUrl: true, isOnline: true, lastSeenAt: true, createdAt: true }
    });

    if (!user) return res.status(404).json({ error: 'User not found' });

    res.json(user);
  } catch (err) {
    res.status(500).json({ error: 'Failed to get user' });
  }
};

export const updateProfile = async (req: AuthRequest, res: Response) => {
  try {
    const { username } = req.body;
    
    const user = await prisma.user.update({
      where: { id: req.user!.userId },
      data: { username },
      select: { id: true, email: true, username: true, avatarUrl: true }
    });

    res.json(user);
  } catch (err: any) {
    if (err.code === 'P2002') {
      return res.status(400).json({ error: 'Username taken' });
    }
    res.status(500).json({ error: 'Failed to update profile' });
  }
};

export const searchUsers = async (req: Request, res: Response) => {
  try {
    const q = req.query.q as string;
    if (!q || q.length < 2) {
      return res.status(400).json({ error: 'Query too short' });
    }

    const users = await prisma.user.findMany({
      where: {
        username: { contains: q, mode: 'insensitive' }
      },
      select: { id: true, username: true, avatarUrl: true },
      take: 10
    });

    res.json(users);
  } catch (err) {
    res.status(500).json({ error: 'Search failed' });
  }
};

export const uploadAvatar = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'No file' });

    const avatarUrl = `/uploads/${req.file.filename}`;
    
    const user = await prisma.user.update({
      where: { id: req.user!.userId },
      data: { avatarUrl },
      select: { id: true, username: true, avatarUrl: true }
    });

    res.json(user);
  } catch (err) {
    res.status(500).json({ error: 'Failed to upload avatar' });
  }
};

export const deleteMe = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user!.userId;
    await prisma.$transaction([
      prisma.friendship.deleteMany({ where: { OR: [{ userId }, { friendId: userId }] } }),
      prisma.tournamentParticipant.deleteMany({ where: { userId } }),
      prisma.user.update({
        where: { id: userId },
        data: {
          email: `deleted_${userId}@deleted.local`,
          username: `deleted_${userId.slice(0, 8)}`,
          password: null,
          avatarUrl: null,
          isOnline: false,
          lastSeenAt: new Date(),
          oauthProvider: null,
          oauthId: null,
          oauthLogin: null,
          winStreak: 0,
          blockedUsers: { set: [] },
          blockedBy: { set: [] },
        },
      }),
    ]);

    return res.json({ message: 'Account deleted' });
  } catch (err) {
    return res.status(500).json({ error: 'Failed to delete account' });
  }
};

