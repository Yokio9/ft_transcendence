# API stuff

quick reference for endpoints

## auth
```
POST /auth/register
POST /auth/login
POST /auth/logout
```

## users
```
GET  /users/me
GET  /users/:id
PATCH /users/me
POST /users/me/avatar
GET  /users/search?q=username
```

## friends
```
POST   /friends/request/:userId
POST   /friends/accept/:id
DELETE /friends/reject/:id
GET    /friends
GET    /friends/pending
DELETE /friends/:id
```

## blocking
```
POST   /block/:id
DELETE /block/:id
GET    /block
```

all protected routes need `Authorization: Bearer <token>` header

return formats are pretty standard json, check the controller files for details
