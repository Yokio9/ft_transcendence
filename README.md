# ft_transcendence

This project has been created as part of the 42 curriculum by [jquinodo], [dimatayi], [aledos-s], [rtari-ca].

## Description
Real-time web app built for the 42 `ft_transcendence` project.  
Stack: Next.js frontend + Express/TypeScript backend + PostgreSQL/Prisma + Socket.IO + Docker/Nginx.

Main delivered features:
- authentication (email/password + OAuth 42)
- profile management (update, avatar upload, account deletion)
- friends/block system with online status
- online game, matchmaking, tournament mode, spectator mode
- in-game real-time chat and leaderboard/stats

## Instructions
### Prerequisites
- Docker + Docker Compose
- Node.js 18+ (only needed for local non-Docker run)

### Run with Docker (recommended)
```bash
cp backend/.env.example backend/.env
docker compose up --build
```

App URLs:
- frontend (via nginx): `https://localhost:8443`
- adminer: `http://localhost:8888`

### Local dev run
```bash
# terminal 1
cd backend && npm install && npm run dev

# terminal 2
cd frontend && npm install && npm run dev
```

## Team Information
| Member | Roles | Scope |
|---|---|---|
| `rtari-ca` | Product Owner, Backend Developer | API design, auth/users/friends/games/stats, Prisma schema, backend integration |
| `aledos-s` | Project Manager, Full-Stack Developer | Socket architecture, tournament/spectator/chat realtime, Docker/prod stabilization |
| `jquinodo` | Technical Lead (Frontend), Developer | Front UI architecture, themes, pages, UX consistency, integration fixes |
| `dimatayi` | Developer | Front visual integration, branch coordination, merge validation |

## Project Management
- Task split by feature domain (backend API, realtime/gameplay, frontend UX/visual).
- Workflow: feature branches -> pull requests -> review -> merge to `dev`/working branch.
- Coordination: regular syncs, blocker resolution in team channel, shared repo templates.

## Technical Stack
- Frontend: Next.js, React, TypeScript, Tailwind/CSS utilities, Socket.IO client
- Backend: Express, TypeScript, Zod validation, JWT auth, Multer uploads, Socket.IO
- Database: PostgreSQL + Prisma ORM
- Infra: Docker Compose, Nginx reverse proxy, Adminer

### Why this stack
- TypeScript end-to-end for consistency and safer refactors.
- Prisma for clear relational modeling and fast iteration.
- Socket.IO for live multiplayer/game events.
- Docker for reproducible setup during team work and evaluation.

## Database Schema
Main models:
- `User` (auth profile, avatar, online status, oauth fields, win streak)
- `Friendship` (pending/accepted friend relations)
- `Game` (players, board state, status, winner, timestamps)
- `Tournament`, `TournamentParticipant`, `TournamentMatch`

Main relations:
- `User` <-> `Friendship` (sent/received)
- `User` -> `Game` (player1/player2/winner)
- `Tournament` -> participants + matches

## Features List
| Feature | What it does | Member(s) |
|---|---|---|
| Auth + OAuth 42 | Register/login/logout + OAuth callback flow | `rtari-ca`, `aledos-s` |
| User profile | `/users/me`, profile update, avatar upload, account deletion | `rtari-ca`, `aledos-s` |
| Friends + block | friend requests, accept/reject, remove, block/unblock | `rtari-ca`, `aledos-s`, `dimatayi` |
| Presence | online/offline + last seen exposed in backend responses | `rtari-ca` |
| Real-time game | matchmaking, live moves, disconnect handling | `aledos-s`, `rtari-ca` |
| Tournament | 4-player queue, bracket progression, winner flow | `aledos-s`, `dimatayi` |
| Spectator mode | list/watch live games in real time | `aledos-s`, `jquinodo` |
| In-game chat | real-time game-room messaging + typing indicator | `aledos-s`, `dimatayi` |
| Stats/leaderboard | user stats and ranking endpoints + UI | `rtari-ca`, `aledos-s`, `dimatayi` |
| Front UX/themes | themed pages, game modes, visual consistency | `jquinodo`, `dimatayi` |

## Modules and Points
| Category | Module | Type | Points | Implementation | Member(s) |
|---|---|---:|---:|---|---|
| Web | Frontend + backend frameworks | Major | 2 | Next.js + Express | all |
| Web | Real-time features | Major | 2 | Socket.IO events (game/chat/tournament/spectator) | `aledos-s`, `rtari-ca` |
| Web | User interaction | Major | 2 | profile + friends + chat | `rtari-ca`, `aledos-s`, `dimatayi` |
| Web | ORM | Minor | 1 | Prisma + PostgreSQL models/migrations | `rtari-ca` |
| User Management | Standard user management/auth | Major | 2 | profile update/avatar/friends/online status | `rtari-ca`, `aledos-s` |
| User Management | Game statistics/history | Minor | 1 | stats + leaderboard + game records | `rtari-ca`, `aledos-s` |
| User Management | OAuth 2.0 | Minor | 1 | 42 OAuth login flow | `rtari-ca`, `aledos-s` |
| Gaming & UX | Complete web game | Major | 2 | playable online Connect4 flow | `dimatayi`, `aledos-s`, `rtari-ca` |
| Gaming & UX | Remote players | Major | 2 | multiplayer on separate clients via sockets | `aledos-s`, `rtari-ca` |
| Gaming & UX | Tournament system | Minor | 1 | queue + semifinal/final logic | `aledos-s`, `dimatayi` |
| Gaming & UX | Spectator mode | Minor | 1 | live game list + spectator updates | `aledos-s`, `jquinodo` |

**Total: 17 points** (14 required minimum).

## Individual Contributions
- `rtari-ca`: backend core (auth/users/friends/block/games/stats), Prisma schema/migrations, API hardening.
- `aledos-s`: realtime backbone (Socket.IO handlers, tournament/spectator/chat), production and docker fixes.
- `jquinodo`: frontend structure/themes/pages, UX polishing, integration adjustments.
- `dimatayi`: frontend visual contributions, gameplay logic, AI/local mode work, friends/stats/chat features, merge/testing support, integration validation.

## Resources
- Prisma docs: https://www.prisma.io/docs
- Express docs: https://expressjs.com
- Socket.IO docs: https://socket.io/docs/v4
- Next.js docs: https://nextjs.org/docs
- PostgreSQL docs: https://www.postgresql.org/docs

