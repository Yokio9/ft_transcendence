import { Request, Response } from 'express';
import { prisma } from '../lib/prisma';
import { hashPassword, verifyPassword } from '../utils/hash';
import { signToken } from '../utils/jwt';
import { env } from '../config/env';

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

export const register = async (req: Request, res: Response) => {
  try {
    const { email, username, password } = req.body;

    const existingUser = await prisma.user.findFirst({
      where: { OR: [{ email }, { username }] },
    });

    if (existingUser) {
      return res.status(400).json({ error: 'User already exists' });
    }

    const hashedPassword = await hashPassword(password);

    const user = await prisma.user.create({
      data: { email, username, password: hashedPassword },
    });

    const token = signToken(user.id);

    res.status(201).json({
      user: { id: user.id, email: user.email, username: user.username },
      token,
    });
  } catch (error) {
    res.status(500).json({ error: 'Registration failed' });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    const user = await prisma.user.findUnique({ where: { email } });

    if (!user || !user.password) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const valid = await verifyPassword(password, user.password);

    if (!valid) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = signToken(user.id);

    res.json({
      user: { id: user.id, email: user.email, username: user.username },
      token,
    });
  } catch (error) {
    res.status(500).json({ error: 'Login failed' });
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

export const oauth42Callback = async (req: Request, res: Response) => {
  try {
    const code = req.query.code as string;
    if (!code) return res.status(400).json({ error: 'Missing code' });

	// DEBUG
    console.log('Code received:', code);
    console.log('Client ID:', env.OAUTH_42_CLIENT_ID);
    console.log('Redirect URI:', env.OAUTH_42_REDIRECT_URI);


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

	    // DEBUG
    console.log('Token response:', tokenData);

    if (!tokenData.access_token) {
      return res.status(401).json({ error: 'OAuth token failed' });
    }

    const meRes = await fetch('https://api.intra.42.fr/v2/me', {
      headers: { Authorization: `Bearer ${tokenData.access_token}` }
    });

    const me = await meRes.json() as OAuth42UserResponse;

	// DEBUG
	//console.log('User data from 42:', me);

    const email = me.email as string;
    const username = (me.login as string) ?? `user_${me.id}`;
    const avatarUrl = me.image?.link as string | undefined;

	// DEBUG
	console.log('Creating/updating user:', { email, username, avatarUrl });

    const user = await prisma.user.upsert({
      where: { email },
      update: { username, avatarUrl },
      create: { email, username, avatarUrl }
    });

	// DEBUG
	console.log('User created/updated:', user);

    const token = signToken(user.id);
    const redirectUrl = `${env.FRONTEND_URL}/profil/oauth?token=${encodeURIComponent(token)}`;

	//DEBUG
	console.log('Redirecting to:', redirectUrl);

    return res.redirect(redirectUrl);
  } catch (err) {
    return res.status(500).json({ error: 'OAuth failed' });
  }
};

