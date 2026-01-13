import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import { prisma } from '../lib/prisma';

export const blockUser = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const userId = req.user!.userId;

    if (id === userId) {
      return res.status(400).json({ error: 'Cannot block yourself' });
    }

    const target = await prisma.user.findUnique({ where: { id } });
    if (!target) return res.status(404).json({ error: 'User not found' });

    // remove any existing friendship
    await prisma.friendship.deleteMany({
      where: {
        OR: [
          { senderId: userId, receiverId: id },
          { senderId: id, receiverId: userId }
        ]
      }
    });

    await prisma.user.update({
      where: { id: userId },
      data: {
        blockedUsers: {
          connect: { id }
        }
      }
    });

    res.json({ message: 'User blocked' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to block user' });
  }
};

export const unblockUser = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    
    await prisma.user.update({
      where: { id: req.user!.userId },
      data: {
        blockedUsers: {
          disconnect: { id }
        }
      }
    });

    res.json({ message: 'User unblocked' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to unblock' });
  }
};

export const getBlockedUsers = async (req: AuthRequest, res: Response) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user!.userId },
      include: {
        blockedUsers: {
          select: { id: true, username: true, avatarUrl: true }
        }
      }
    });

    res.json(user?.blockedUsers || []);
  } catch (err) {
    res.status(500).json({ error: 'Failed to get blocked users' });
  }
};

