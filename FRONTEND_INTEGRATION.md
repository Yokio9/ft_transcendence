# Frontend Integration Guide

## C'est quoi un hook ?

Un hook c'est juste une fonction qui fait les appels API pour toi. Tu n'as pas besoin de faire de `fetch` ou de gérer les tokens, tout est déjà fait.

Tu appelles la fonction → elle parle au backend → elle te retourne les données.

## Setup

1. Lancer le backend + DB:
```bash
docker-compose up --build
```

2. Ajouter dans `frontend/.env.local`:
```
NEXT_PUBLIC_API_URL=https://localhost:8443/api
```

3. Importer dans ton component:
```tsx
import { useAuth } from '@/hooks';
```

---

## Auth (login, register, logout)

```tsx
'use client';
import { useAuth } from '@/hooks';

export default function LoginPage() {
  const { user, loading, login, register, logout } = useAuth();

  // user = l'utilisateur connecté (null si pas connecté)
  // loading = true pendant le chargement initial

  const handleLogin = async () => {
    await login('email@test.com', 'password123');
    // user est maintenant rempli, token stocké automatiquement
  };

  const handleRegister = async () => {
    await register('email@test.com', 'username', 'password123');
    // pareil, connecté automatiquement après register
  };

  const handleLogout = () => {
    logout();
    // user = null, token supprimé
  };

  if (loading) return <p>Chargement...</p>;
  if (!user) return <button onClick={handleLogin}>Se connecter</button>;
  return <p>Salut {user.username} <button onClick={handleLogout}>Logout</button></p>;
}
```

---

## Games (créer, rejoindre, matchmaking)

```tsx
'use client';
import { useState } from 'react';
import { useGames } from '@/hooks';

export default function GamePage() {
  const { createGame, joinGame, getGame, matchmake, cancelMatchmake, endGame } = useGames();
  const [game, setGame] = useState(null);

  // Créer une partie
  const handleCreate = async () => {
    const g = await createGame();
    setGame(g); // → { id, player1Id, status: 'WAITING', ... }
  };

  // Matchmaking (trouver un adversaire auto)
  const handleMatchmake = async () => {
    const g = await matchmake();
    setGame(g);
  };

  // Rejoindre une partie existante
  const handleJoin = async (gameId: string) => {
    const g = await joinGame(gameId);
    setGame(g);
  };

  return (
    <div>
      <button onClick={handleCreate}>Créer une partie</button>
      <button onClick={handleMatchmake}>Matchmaking</button>
      {game && <p>Partie: {game.id} - Status: {game.status}</p>}
    </div>
  );
}
```

---

## Friends (amis)

```tsx
'use client';
import { useFriends } from '@/hooks';

export default function FriendsPage() {
  const { getFriends, getPending, sendRequest, accept, reject } = useFriends();

  // Liste des amis
  const friends = await getFriends();

  // Demandes en attente
  const pending = await getPending();

  // Envoyer une demande d'ami
  await sendRequest(userId);

  // Accepter une demande
  await accept(requestId);

  // Refuser une demande
  await reject(requestId);
}
```

---

## Stats (statistiques, classement)

```tsx
'use client';
import { useStats } from '@/hooks';

export default function StatsPage() {
  const { getUserStats, getLeaderboard } = useStats();

  // Stats d'un joueur
  const stats = await getUserStats(userId);
  // → { wins, losses, total, winrate }

  // Classement
  const leaderboard = await getLeaderboard();
}
```

---

## Résumé

| Hook | Fonctions |
|------|-----------|
| `useAuth` | `user`, `loading`, `login(email, pwd)`, `register(email, username, pwd)`, `logout()` |
| `useGames` | `createGame()`, `joinGame(id)`, `getGame(id)`, `matchmake()`, `cancelMatchmake()`, `endGame(id, winnerId)` |
| `useFriends` | `getFriends()`, `getPending()`, `sendRequest(userId)`, `accept(id)`, `reject(id)` |
| `useStats` | `getUserStats(userId)`, `getLeaderboard()` |

Pas besoin de gérer les tokens ou les URLs. Tout est fait dans les hooks.
