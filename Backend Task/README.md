# Osumare Tasks RESTful API

A modular Node.js + Express.js RESTful Task Management API backed by an in-memory `Map` store with JWT authentication, pagination, filtering, sorting, and centralized error handling.

## Setup & Running Locally
```bash
npm install
npm start
```
The server starts on `http://localhost:4000` (or `npm run dev` for watch mode).

### Environment Variables
Copy `.env.example` to `.env` and configure as needed:

| Variable | Default | Description |
| :--- | :--- | :--- |
| `PORT` | `4000` | HTTP server port |
| `JWT_SECRET` | `osumare-dev-secret-change-in-prod` | Secret key used to sign/verify HS256 JWTs |
| `JWT_EXPIRES_IN` | `1h` | Token expiration window |

## API Documentation

### 1. Issue Demo Bearer Token
`POST /auth/token`

```bash
curl -X POST http://localhost:4000/auth/token \
  -H "Content-Type: application/json" \
  -d '{"username":"pratik"}'
```
Response (`200 OK`):
```json
{
  "token": "<jwt-token>",
  "tokenType": "Bearer",
  "expiresIn": "1h"
}
```

### 2. List Tasks (Pagination, Filtering, Sorting)
`GET /tasks?page=1&limit=10&status=pending&sortBy=createdAt&order=desc`

```bash
curl "http://localhost:4000/tasks?page=1&limit=1&status=pending&sortBy=title&order=asc"
```
Response (`200 OK`):
```json
{
  "data": [
    {
      "id": "3",
      "title": "Add JWT Route Protection",
      "description": "Secure POST, PUT, and DELETE task endpoints with bearer tokens.",
      "status": "pending",
      "priority": "medium",
      "createdAt": "2026-12-11T09:03:26.939Z",
      "updatedAt": "2026-12-11T09:03:26.939Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 1,
    "total": 2,
    "totalPages": 2
  }
}
```

### 3. Get Task by ID
`GET /tasks/:id` (`200 OK` or `404 Not Found`)

```bash
curl http://localhost:4000/tasks/1
```
Response (`200 OK`):
```json
{
  "data": {
    "id": "1",
    "title": "Audit Real Estate Landing Page",
    "description": "Review responsive breakpoints and WCAG AA contrast across all sections.",
    "status": "completed",
    "priority": "high",
    "createdAt": "2026-12-11T07:03:26.939Z",
    "updatedAt": "2026-12-11T07:03:26.939Z"
  }
}
```

### 4. Create Task (Protected)
`POST /tasks` (`201 Created`, `400 Bad Request`, `401 Unauthorized`)

```bash
curl -X POST http://localhost:4000/tasks \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{"title":"Deploy API","description":"Verify production env vars","status":"pending","priority":"high"}'
```
Response (`201 Created`):
```json
{
  "data": {
    "id": "5",
    "title": "Deploy API",
    "description": "Verify production env vars",
    "status": "pending",
    "priority": "high",
    "createdAt": "2026-12-11T11:04:08.997Z",
    "updatedAt": "2026-12-11T11:04:08.997Z"
  }
}
```

### 5. Update Task (Protected)
`PUT /tasks/:id` (`200 OK`, `400 Bad Request`, `401 Unauthorized`, `404 Not Found`)

```bash
curl -X PUT http://localhost:4000/tasks/5 \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{"title":"Deploy API","description":"Verified production env vars","status":"completed","priority":"low"}'
```
Response (`200 OK`):
```json
{
  "data": {
    "id": "5",
    "title": "Deploy API",
    "description": "Verified production env vars",
    "status": "completed",
    "priority": "low",
    "createdAt": "2026-12-11T11:04:08.997Z",
    "updatedAt": "2026-12-11T11:04:09.037Z"
  }
}
```

### 6. Delete Task (Protected)
`DELETE /tasks/:id` (`200 OK`, `401 Unauthorized`, `404 Not Found`)

```bash
curl -X DELETE http://localhost:4000/tasks/5 \
  -H "Authorization: Bearer <token>"
```
Response (`200 OK`):
```json
{
  "message": "Task deleted successfully",
  "data": {
    "id": "5",
    "title": "Deploy API",
    "description": "Verified production env vars",
    "status": "completed",
    "priority": "low",
    "createdAt": "2026-12-11T11:04:08.997Z",
    "updatedAt": "2026-12-11T11:04:09.037Z"
  }
}
```
