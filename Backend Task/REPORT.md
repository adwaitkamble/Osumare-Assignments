# Technical Report — Osumare Tasks RESTful API

## 1. Architectural Approach
The API is structured around a layered Express.js architecture under `src/` with ES Modules (`"type": "module"`):

- **`src/app.js` & `src/server.js`**: Separates Express app wiring (`app.js`) from HTTP port binding (`server.js`) so the application can be imported cleanly for testing.
- **`src/routes/` (`authRoutes.js`, `taskRoutes.js`)**: Maps HTTP verbs and URL paths to controllers and attaches route-level authentication middleware.
- **`src/controllers/` (`authController.js`, `taskController.js`)**: Parses request parameters/query strings, invokes validation and store operations, and formats HTTP responses (`200`, `201`).
- **`src/middleware/` (`auth.js`, `errorHandler.js`)**: Enforces JWT bearer authentication (`401`), handles unknown routes (`404`), and centralizes operational and JSON syntax error formatting (`400`, `500`).
- **`src/store/taskStore.js`**: Encapsulates all in-memory data access behind a clean repository interface.
- **`src/utils/` (`AppError.js`, `validateTask.js`)**: Provides typed operational errors and strict payload validation.

---

## 2. Data Structure Trade-Off: `Map` $O(1)$ vs. `Array` $O(n)$

| Operation | In-Memory `Map<string, Task>` | Plain `Array<Task>` |
| :--- | :--- | :--- |
| **Lookup by ID (`GET /tasks/:id`)** | **$O(1)$** average hash lookup | $O(n)$ linear scan (`Array.find`) |
| **Update by ID (`PUT /tasks/:id`)** | **$O(1)$** `map.get` + `map.set` | $O(n)$ `Array.findIndex` + mutate |
| **Delete by ID (`DELETE /tasks/:id`)** | **$O(1)$** `map.delete` (no shifting) | $O(n)$ `findIndex` + `splice` shift |
| **Create (`POST /tasks`)** | **$O(1)$** `map.set` | $O(1)$ amortized `Array.push` |
| **List All (`GET /tasks`)** | $O(n)$ (`Array.from(map.values())`) | $O(n)$ shallow copy |
| **Memory Overhead** | Slightly higher per-entry hash table overhead | Lower raw contiguous memory |

**Why `Map` was chosen:** Single-resource operations (`GET /:id`, `PUT /:id`, `DELETE /:id`) are keyed directly by `id`. Using `Map` keeps those operations $O(1)$ regardless of collection size, preserves insertion order natively, and avoids $O(n)$ array shifting on deletions. The small hash-table memory overhead is negligible for an in-memory service.

---

## 3. Filtering, Sorting & Pagination Complexity (`GET /tasks`)
For `GET /tasks?page=1&limit=10&status=pending&sortBy=createdAt&order=desc`:

1. **Snapshot**: `Array.from(tasks.values())` — **$O(n)$** time and **$O(n)$** auxiliary space.
2. **Filtering (`status`)**: Single pass with `.filter()` — **$O(n)$** time.
3. **Sorting (`createdAt` or `title`)**: `Array.prototype.sort` (Timsort in V8) — **$O(m \log m)$** time where $m \le n$ is the filtered count, using `localeCompare` for case-insensitive title ordering and ISO-8601 string comparison for timestamps.
4. **Pagination (`page`, `limit`)**: `Array.prototype.slice(offset, offset + limit)` — **$O(k)$** time where $k = \text{limit}$ (bounded to `1..100`).

**Overall `GET /tasks` Complexity:** **$O(n + m \log m)$** time and **$O(n)$** space, with validated query bounds (`page >= 1`, `1 <= limit <= 100`) to prevent unbounded slice allocations.

---

## 4. Validation & Centralized Error Handling
- **Payload Validation (`src/utils/validateTask.js`)**:
  - Verifies the body is a plain JSON object.
  - Enforces non-empty trimmed strings for `title` and `description` on both `POST` and `PUT`.
  - Restricts `status` to `'pending' | 'completed'` (defaults to `'pending'` on `POST`) and `priority` to `'low' | 'medium' | 'high'` (defaults to `'medium'` on `POST`).
  - Collects all field errors and throws `AppError(400, 'Validation failed', errors)`.
- **Centralized Error Middleware (`src/middleware/errorHandler.js`)**:
  - Unmatched routes fall through to `notFoundHandler` → `AppError(404, ...)`.
  - Malformed JSON bodies caught by `express.json()` (`SyntaxError`) are normalized to `400 Bad Request`.
  - Unexpected non-operational errors (`statusCode >= 500`) return a generic `500 Internal server error` without leaking stack traces.

---

## 5. Stateless JWT Authentication Design
- **Token Issuance (`POST /auth/token`)**: Issues an `HS256`-signed JWT (`jsonwebtoken.sign`) with `sub` (username, defaulting to `'demo-user'`), `role: 'user'`, and configurable `JWT_EXPIRES_IN` (`1h` default).
- **Route Protection (`requireAuth` in `src/middleware/auth.js`)**:
  - Applied to mutating endpoints (`POST /tasks`, `PUT /tasks/:id`, `DELETE /tasks/:id`), while read endpoints (`GET /tasks`, `GET /tasks/:id`, `GET /health`) remain publicly readable.
  - Extracts the `Authorization: Bearer <token>` header, verifies signature and expiration via `jwt.verify`, attaches `req.user`, and returns `401 Unauthorized` on missing, malformed, or invalid/expired tokens.
