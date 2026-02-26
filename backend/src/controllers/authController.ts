import { Request, Response } from 'express';
import { prisma } from '../lib/prisma';
import { hashPassword, verifyPassword } from '../utils/hash';
import { signToken } from '../utils/jwt';
import { env } from '../config/env';
import { AuthRequest } from '../middleware/auth';

interface OAuth42TokenResponse {
  access_token?: string;
  token_type?: string;
  expires_in?: number;
  refresh_token?: string;
  scope?: string;
  created_at?: number;
}

interface OAuth42UserResponse {
  id: number;
  email: string;
  login: string;
  image?: {
    link?: string;
  };
}

const markUserPresence = async (userId: string, isOnline: boolean) =>
  prisma.user.update({
    where: { id: userId },
    data: { isOnline, lastSeenAt: new Date() },
  });

export const register = async (req: Request, res: Response) => {
  try {
    const { email, username, password } = req.body;

    const existingUser = await prisma.user.findFirst({
      where: { OR: [{ email }, { username }] },
    });

    if (existingUser) {
      return res.status(400).json({ error: 'Un compte avec cet email ou ce nom d\'utilisateur existe déjà' });
    }

    const hashedPassword = await hashPassword(password);

    const user = await prisma.user.create({
      data: { email, username, password: hashedPassword, isOnline: true, lastSeenAt: new Date() },
    });

    const token = signToken(user.id);

    res.status(201).json({
      user: { id: user.id, email: user.email, username: user.username, avatarUrl: user.avatarUrl },
      token,
    });
  } catch (error) {
    res.status(500).json({ error: 'Erreur lors de l\'inscription' });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    const user = await prisma.user.findUnique({ where: { email } });

    if (!user || !user.password) {
      return res.status(401).json({ error: 'Email ou mot de passe incorrect' });
    }

    const valid = await verifyPassword(password, user.password);

    if (!valid) {
      return res.status(401).json({ error: 'Email ou mot de passe incorrect' });
    }

    await markUserPresence(user.id, true);
    const token = signToken(user.id);

    res.json({
      user: { id: user.id, email: user.email, username: user.username, avatarUrl: user.avatarUrl },
      token,
    });
  } catch (error) {
    res.status(500).json({ error: 'Erreur de connexion' });
  }
};

export const logout = async (req: AuthRequest, res: Response) => {
  try {
    await markUserPresence(req.user!.userId, false);
    return res.json({ message: 'Logged out' });
  } catch (error) {
    return res.status(500).json({ error: 'Logout failed' });
  }
};

export const oauth42Start = (req: Request, res: Response) => {
  const params = new URLSearchParams({
    client_id: env.OAUTH_42_CLIENT_ID,
    redirect_uri: env.OAUTH_42_REDIRECT_URI,
    response_type: 'code',
    scope: 'public'
  });

  const url = `https://api.intra.42.fr/oauth/authorize?${params.toString()}`;
  return res.redirect(url);
};

const usedCodes = new Set<string>();

const resolveOAuthUsername = async (rawLogin: string | undefined, email: string, oauthId: number): Promise<string> => {
  const base = (rawLogin?.trim() || `user_${oauthId}`).toLowerCase();

  const isAvailable = async (candidate: string) => {
    const existing = await prisma.user.findUnique({
      where: { username: candidate },
      select: { email: true },
    });
    return !existing || existing.email === email;
  };

  if (await isAvailable(base)) return base;

  const firstFallback = `${base}_42`;
  if (await isAvailable(firstFallback)) return firstFallback;

  for (let i = 1; i <= 50; i++) {
    const candidate = `${base}_42_${i}`;
    if (await isAvailable(candidate)) return candidate;
  }

  return `user_${oauthId}_${Date.now().toString().slice(-6)}`;
};

export const oauth42Callback = async (req: Request, res: Response) => {
  try {
    const code = req.query.code as string;
    if (!code) return res.status(400).json({ error: 'Missing code' });

    if (usedCodes.has(code)) {
      const frontendBase = env.FRONTEND_URL.replace(/\/+$/, '');
      return res.redirect(`${frontendBase}/profil/oauth`);
    }
    usedCodes.add(code);
    setTimeout(() => usedCodes.delete(code), 5 * 60 * 1000);

    const tokenRes = await fetch('https://api.intra.42.fr/oauth/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        grant_type: 'authorization_code',
        client_id: env.OAUTH_42_CLIENT_ID,
        client_secret: env.OAUTH_42_CLIENT_SECRET,
        code,
        redirect_uri: env.OAUTH_42_REDIRECT_URI
      })
    });

    const tokenData = await tokenRes.json() as OAuth42TokenResponse;

    if (!tokenData.access_token) {
      return res.status(401).json({ error: 'OAuth token failed' });
    }

    const meRes = await fetch('https://api.intra.42.fr/v2/me', {
      headers: { Authorization: `Bearer ${tokenData.access_token}` }
    });

    const me = await meRes.json() as OAuth42UserResponse;

    const email = me.email as string;
    const username = await resolveOAuthUsername(me.login, email, me.id);
    const avatarUrl = me.image?.link as string | undefined;
    const oauthLogin = me.login as string;
    const oauthId = String(me.id);

    const user = await prisma.user.upsert({
      where: { email },
      update: {
        username,
        avatarUrl,
        isOnline: true,
        lastSeenAt: new Date(),
        oauthProvider: '42',
        oauthId,
        oauthLogin,
      },
      create: {
        email,
        username,
        avatarUrl,
        isOnline: true,
        lastSeenAt: new Date(),
        oauthProvider: '42',
        oauthId,
        oauthLogin,
      }
    });

    console.log('[OAuth42] User authenticated:', user.id);

    const token = signToken(user.id);
    const frontendBase = env.FRONTEND_URL.replace(/\/+$/, '');
    const redirectUrl = `${frontendBase}/profil/oauth?token=${encodeURIComponent(token)}`;

    return res.redirect(redirectUrl);
  } catch (err) {
    console.error('[OAuth42] Error:', err);
    return res.status(500).json({ error: 'OAuth failed' });
  }
};

