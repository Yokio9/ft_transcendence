*This project has been created as part of the 42 curriculum by rtari-ca, aledos-s, jquinodo, dimatayi.*

# ft_transcendence

## Description
`ft_transcendence` is a multiplayer web application (game + social features).

Key features:
- secure authentication (email/password + OAuth 42)
- user profiles with avatar upload
- friends system (request/accept/reject/remove) + online status
- real-time gameplay and spectator mode
- game stats, history, and leaderboard

## Instructions
### Prerequisites
- Docker + Docker Compose
- `backend/.env` file (copy from `backend/.env.example`)

### Run (recommended)
```bash
cp backend/.env.example backend/.env
docker compose up --build
```

### Important Docker commands
```bash
docker compose up --build
docker compose down
docker compose logs -f
```

### Access
- app: `https://localhost:8443`
- adminer: `http://localhost:8888`

### Local (without Docker)
```bash
# backend
cd backend
npm install
npm run dev

# frontend
cd frontend
npm install
npm run dev
```

## Team Information
| Member | Role(s) | Responsibilities |
|---|---|---|
| `rtari-ca` | Backend Dev | product priorities, backend APIs, auth/stats integration |
| `aledos-s` | Project Manager, Full-Stack Dev | planning/sync, realtime flows, integration support |
| `jquinodo` | Technical Lead (Frontend), Dev | frontend architecture, UI consistency, integration |
| `dimatayi` | Product Owner | gameplay/frontend features, tests and merge support |

## Project Management
- Work organization: feature-based split (backend, realtime, frontend).
- Tracking tool: GitHub (issues + pull requests).
- Communication: Notion, team chat/voice + regular sync meetings.

## Technical Stack
- Frontend: Next.js, React, TypeScript
- Backend: Express, TypeScript, Socket.IO, Zod
- Database: PostgreSQL + Prisma ORM
- Infra: Docker Compose, Nginx, Adminer

Why:
- TypeScript for safer code and easier maintenance.
- Prisma for relational schema clarity and faster queries/migrations.
- Socket.IO for real-time multiplayer events.
- Docker for reproducible setup during evaluation.

## Database Schema
Main entities:
- `User`
- `Friendship`
- `Game`
- `Tournament`
- `TournamentParticipant`
- `TournamentMatch`

Key fields and data types:
- `User`: `id (String, UUID)`, `email (String, unique)`, `username (String, unique)`, `password (String?)`, `avatarUrl (String?)`, `isOnline (Boolean)`, `createdAt (DateTime)`
- `Friendship`: `id (String, UUID)`, `userId (String)`, `friendId (String)`, `status (Enum: PENDING | ACCEPTED | BLOCKED)`, `createdAt (DateTime)`
- `Game`: `id (String, UUID)`, `player1Id (String)`, `player2Id (String?)`, `board (Json/String)`, `status (Enum: WAITING | ONGOING | FINISHED)`, `winnerId (String?)`, `createdAt (DateTime)`
- `Tournament`: `id (String, UUID)`, `name (String?)`, `status (Enum)`, `createdAt (DateTime)`
- `TournamentParticipant`: `id (String, UUID)`, `tournamentId (String)`, `userId (String)`, `seed (Int)`
- `TournamentMatch`: `id (String, UUID)`, `tournamentId (String)`, `player1Id (String?)`, `player2Id (String?)`, `winnerId (String?)`, `round (Int)`

Core relations:
- `User` <-> `Friendship` (sender/receiver)
- `User` -> `Game` (`player1`, `player2`, `winner`)
- `Tournament` -> participants + matches

## Features List
| Feature | Description | Member(s) |
|---|---|---|
| Auth + OAuth | registration, login, JWT, OAuth 42 | `rtari-ca`, `aledos-s` |
| User profile | profile read/update, avatar upload, account delete | `rtari-ca`, `aledos-s` |
| Friends | request/accept/reject/remove, pending list | `rtari-ca`, `aledos-s` |
| Game | multiplayer game loop, moves, winner logic | `jquinodo`, `dimatayi`, `rtari-ca` |
| Realtime | websocket updates for game/spectator/chat | `aledos-s` |
| Stats | user stats, leaderboard, match history endpoints | `rtari-ca`, `aledos-s` |
| Frontend UI | app pages, theme integration, UX polish, sounds | `jquinodo`, `dimatayi` |

## Modules
| Category | Module | Type | Points | Implementation | Member(s) |
|---|---|---:|---:|---|---|
| Web | Frontend + backend frameworks | Major | 2 | Next.js + Express | all |
| Web | Real-time features | Major | 2 | Socket.IO live events |`rtari-ca` |
| Web | User interaction | Major | 2 | profile + friends + chat | `jquinodo`, `aledos-s`, `dimatayi` |
| Web | ORM | Minor | 1 | Prisma with PostgreSQL | `rtari-ca` |
| User Management | Standard user management/auth | Major | 2 | profile + avatar + friends + online status | `rtari-ca`, `aledos-s` |
| User Management | Game stats/history | Minor | 1 | stats + leaderboard + history endpoints | `rtari-ca`, `aledos-s` |
| User Management | OAuth 2.0 | Minor | 1 | OAuth 42 login flow | `aledos-s` |
| Gaming & UX | Complete web-based game | Major | 2 | functional multiplayer game | `aledos-s`, `dimatayi`, `jquinodo` |
| Gaming & UX | Remote players | Major | 2 | real-time play between separate clients | `aledos-s` |
| Gaming & UX | Tournament system | Minor | 1 | participant queue + match progression | `aledos-s`, `dimatayi` |
| Gaming & UX | Spectator mode | Minor | 1 | live game watching | `aledos-s`, `jquinodo` |
| Gaming & UX | AI Opponent | Major | 2 | minimax + alpha-beta pruning, 4 difficulty levels | `dimatayi`, `jquinodo` |
| Gaming & UX | Game Customization Options | Minor | 1 | 3 visual themes, chrono mode, audio system | `jquinodo`, `dimatayi` |
| Cybersecurity | GDPR Compliance | Minor | 1 | account deletion + anonymization, privacy policy | `rtari-ca`, `aledos-s` |

**Total points: 21**

## Individual Contributions
- `rtari-ca`: backend architecture and endpoints (auth, users, friends, games, stats), Prisma and API behavior.
- `aledos-s`: realtime system (sockets, tournament, spectator, chat), backend/frontend integration.
- `jquinodo`: frontend structure and UI implementation, page integration.
- `dimatayi`: gameplay/frontend implementation support, tests and integration fixes.

## Resources
- Next.js docs: https://nextjs.org/docs
- React docs: https://react.dev
- Express docs: https://expressjs.com
- Prisma docs: https://www.prisma.io/docs
- Socket.IO docs: https://socket.io/docs/v4
- PostgreSQL docs: https://www.postgresql.org/docs

AI usage:
- Used for repetitive tasks: quick refactors, syntax checks, boilerplate cleanup, and documentation drafting.
- All generated code/text was reviewed, tested, and adapted by the team before merge.
