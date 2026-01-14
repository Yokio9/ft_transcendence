# Backend - État d'avancement

## Ce qui est déjà fait

### Phase 1-3: Infrastructure + Auth + Gestion utilisateurs (COMPLET)

**Infrastructure de base:**
- Serveur Express + TypeScript configuré
- Base de données PostgreSQL avec Prisma ORM
- Docker setup (docker-compose.yml)
- Structure de dossiers organisée (routes, controllers, middleware, utils)
- Gestion d'erreurs globale
- Variables d'environnement (.env)

**Système d'authentification:**
- Inscription utilisateur (POST `/auth/register`)
- Connexion (POST `/auth/login`)
- Logout (POST `/auth/logout`)
- Tokens JWT (génération + vérification)
- Hashage de mots de passe avec bcrypt
- Middleware d'authentification pour protéger les routes
- Validation des inputs avec Zod

**Gestion des utilisateurs:**
- Récupérer son profil (GET `/users/me`)
- Récupérer un utilisateur par ID (GET `/users/:id`)
- Modifier son profil (PATCH `/users/me`)
- Upload d'avatar (POST `/users/me/avatar`)
- Recherche d'utilisateurs (GET `/users/search?q=username`)

**Système d'amis:**
- Envoyer une demande d'ami (POST `/friends/request/:userId`)
- Accepter une demande (POST `/friends/accept/:id`)
- Refuser une demande (DELETE `/friends/reject/:id`)
- Liste des amis (GET `/friends`)
- Liste des demandes en attente (GET `/friends/pending`)
- Supprimer un ami (DELETE `/friends/:id`)

**Blocage d'utilisateurs:**
- Bloquer un utilisateur (POST `/block/:id`)
- Débloquer (DELETE `/block/:id`)
- Liste des bloqués (GET `/block`)

**Documentation:**
- Documentation API basique (docs/API.md)

---

## En cours: Games API (2/6 fait)

**Déjà implémenté:**
- Créer une partie (POST `/games`)
- Récupérer une partie (GET `/games/:id`)
- Rejoindre une partie (POST `/games/:id/join`)

**Reste à faire:**
- Faire un coup (POST `/games/:id/move`)
- Matchmaking (POST `/games/matchmake`)
- Terminer une partie (POST `/games/:id/end`)
- Historique des parties (GET `/users/:id/games`)

---

## À faire: WebSockets (Alexandra)

### Pourquoi les WebSockets?

Pour avoir de la **communication en temps réel** bidirectionnelle:
- Les coups de jeu apparaissent instantanément chez l'adversaire
- Notifications en temps réel (demandes d'amis, invitations de jeu)
- Chat en direct (si on fait ce module)
- Statut en ligne/hors ligne des utilisateurs
- Matchmaking en temps réel

**Sans WebSocket:** Le frontend doit demander toutes les 2 secondes "y'a du nouveau?"
**Avec WebSocket:** Le serveur envoie les updates instantanément quand quelque chose se passe

---

## Tâches WebSocket détaillées

### 1. Structure des dossiers à créer

```
backend/src/socket/
├── index.ts                    # Setup Socket.io + gestion des connexions
├── middleware/
│   └── auth.ts                 # Vérifier le JWT pour les connexions WebSocket
├── handlers/
│   ├── gameHandler.ts          # Events liés au jeu (coups, rejoindre room)
│   ├── chatHandler.ts          # Events de chat (optionnel)
│   └── notificationHandler.ts # Notifications temps réel
└── utils/
    └── rooms.ts                # Helpers pour gérer les salles de jeu
```

### 2. Étape par étape

**Étape 1: Setup Socket.io de base**

Créer `src/socket/index.ts`:

```typescript
import { Server } from 'socket.io';
import http from 'http';
import { env } from '../config/env';

export const initSocket = (httpServer: http.Server) => {
  const io = new Server(httpServer, {
    cors: {
      origin: env.FRONTEND_URL,
      credentials: true
    }
  });

  console.log('Socket.io initialized');

  return io;
};
```

**Étape 2: Intégrer dans server.ts**

Modifier `src/server.ts` pour utiliser http.Server au lieu d'Express directement:

```typescript
import http from 'http';
import { initSocket } from './socket';

// ... tout ton code Express existant ...

const server = http.createServer(app);
const io = initSocket(server);

// Rendre io accessible globalement
export { io };

server.listen(env.PORT, () => {
  console.log(`Server running on port ${env.PORT}`);
});
```

**Étape 3: Middleware d'authentification WebSocket**

Créer `src/socket/middleware/auth.ts`:

```typescript
import { Socket } from 'socket.io';
import { verifyToken } from '../../utils/jwt';

export const socketAuthMiddleware = (socket: Socket, next: (err?: Error) => void) => {
  try {
    const token = socket.handshake.auth.token;
    
    if (!token) {
      return next(new Error('Authentication error'));
    }

    const payload = verifyToken(token);
    socket.data.userId = payload.userId;
    next();
  } catch (error) {
    next(new Error('Authentication error'));
  }
};
```

**Étape 4: Game event handlers**

Créer `src/socket/handlers/gameHandler.ts`:

```typescript
import { Server, Socket } from 'socket.io';

export const setupGameHandlers = (io: Server, socket: Socket) => {
  // Rejoindre une salle de jeu
  socket.on('game:join', (gameId: string) => {
    socket.join(`game:${gameId}`);
    console.log(`User ${socket.data.userId} joined game ${gameId}`);
    
    // Notifier les autres joueurs
    socket.to(`game:${gameId}`).emit('game:player_joined', {
      userId: socket.data.userId
    });
  });

  // Quitter une salle de jeu
  socket.on('game:leave', (gameId: string) => {
    socket.leave(`game:${gameId}`);
    socket.to(`game:${gameId}`).emit('game:player_left', {
      userId: socket.data.userId
    });
  });

  // Faire un coup (coordonnées envoyées par le frontend)
  socket.on('game:move', async (data: { gameId: string; column: number }) => {
    const { gameId, column } = data;
    
    // Ici tu appellerais ta logique backend pour valider et enregistrer le coup
    // Pour l'instant, on broadcast juste aux autres joueurs
    socket.to(`game:${gameId}`).emit('game:move_made', {
      userId: socket.data.userId,
      column,
      timestamp: new Date()
    });
  });

  // Gestion de la déconnexion
  socket.on('disconnect', () => {
    console.log(`User ${socket.data.userId} disconnected`);
    // Optionnel: notifier les parties en cours que le joueur s'est déconnecté
  });
};
```

**Étape 5: Connecter tout ensemble**

Modifier `src/socket/index.ts` pour utiliser le middleware et les handlers:

```typescript
import { Server } from 'socket.io';
import http from 'http';
import { env } from '../config/env';
import { socketAuthMiddleware } from './middleware/auth';
import { setupGameHandlers } from './handlers/gameHandler';

export const initSocket = (httpServer: http.Server) => {
  const io = new Server(httpServer, {
    cors: {
      origin: env.FRONTEND_URL,
      credentials: true
    }
  });

  // Appliquer le middleware d'auth
  io.use(socketAuthMiddleware);

  // Gérer les connexions
  io.on('connection', (socket) => {
    console.log(`User connected: ${socket.data.userId}`);
    
    // Setup les handlers pour ce socket
    setupGameHandlers(io, socket);
  });

  console.log('Socket.io initialized');
  return io;
};
```

---

### 3. Installation des dépendances

```bash
cd backend
npm install socket.io
npm install -D @types/socket.io
```

---

### 4. Testing

**Pour tester sans frontend:**

Utilise un outil comme Postman ou un script Node simple:

```javascript
// test-socket.js
const io = require('socket.io-client');

const socket = io('http://localhost:3000', {
  auth: {
    token: 'TON_JWT_TOKEN_ICI'
  }
});

socket.on('connect', () => {
  console.log('Connected!');
  
  // Rejoindre une game
  socket.emit('game:join', 'game-id-123');
  
  // Faire un coup
  socket.emit('game:move', { gameId: 'game-id-123', column: 3 });
});

socket.on('game:move_made', (data) => {
  console.log('Move received:', data);
});
```

---

### 5. Ce qui reste après WebSocket de base

Une fois le setup de base fait, on pourra ajouter:
- Système de notification en temps réel
- Chat (si on fait ce module)
- Matchmaking temps réel
- Statut en ligne/hors ligne des users
- Reconnexion automatique en cas de déconnexion

---

## Avancement global

**Fait:** 33/67 commits (49%)

| Phase | Statut |
|-------|--------|
| 1. Infrastructure | DONE 10/10 |
| 2. Authentication | DONE 10/10 |
| 3. User Management | DONE 10/10 |
| 4. Game API | EN COURS 2/6 |
| 5. WebSocket | TODO 0/10 |
| 6. Tournament | TODO 0/8 |
| 7. Statistics | TODO 0/6 |
| 8. Polish | TODO 0/7 |

---

## Objectif

**Main-in mi-février / fin février**

**Qui fait quoi:**
- Rodrigo: termine Games API + aide WebSocket
- Alexandra: implémente WebSocket complet
- Frontend team: intègre le WebSocket côté client

---

## Ressources utiles

- Socket.io docs: https://socket.io/docs/v4/
- Prisma docs: https://www.prisma.io/docs
- JWT expliqué: https://jwt.io/introduction

