# Backend Commands

## Docker

```bash
# Start everything
docker-compose up

# Stop
docker-compose down

# Rebuild
docker-compose up --build

# Check database
docker exec -it ft_transcendence-postgres-1 psql -U transcendence
```

## Prisma

```bash
# Generate client
npx prisma generate

# Run migrations
npx prisma migrate dev

# Reset database
npx prisma migrate reset

# Open studio
npx prisma studio
```

## Development

```bash
# Install deps
npm install

# Run dev server
npm run dev

# Build
npm run build
```

## Testing endpoints

```bash
# Register
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","username":"test","password":"Test1234!"}'

# Login
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"Test1234!"}'

# Get user (needs token)
curl http://localhost:3000/users/me \
  -H "Authorization: Bearer YOUR_TOKEN"
```

## Main features

- Auth: `/auth/register`, `/auth/login`
- Users: `/users/me`, `/users/:id`, `/users/search`
- Friends: `/friends`, `/friends/request/:userId`
- Games: `/games`, `/games/:id/join`, `/games/matchmake`
- Stats: `/stats/:userId`, `/stats/leaderboard`

