# Daymark Backend — Architecture, Request Flow, Data Trace, JWT & Cookies

This guide explains how the Daymark backend (`e:\projects\Daymark\server`) is structured, what happens step by step when the frontend calls an API, how data like `user.id` and `password` move through the system, and how JWT authentication and HTTP-only cookies work in detail.

---

## 1. Backend Architecture Explained

The backend uses **Node.js + Express.js + Mongoose (MongoDB)** with **ES Modules** (`"type": "module"` in [`package.json`](../server/package.json#L4)) following an **MVC + Service Layer + Middleware** pattern:

```text
server/
├── config/
│   └── db.js                   # Single Mongoose MongoDB connection helper
├── models/
│   ├── User.js                 # User Mongoose schema & collection
│   └── Task.js                 # Task Mongoose schema, indexes & collection
├── schema/
│   ├── userSchema.js           # Joi validation schemas for auth/profile
│   └── taskSchema.js           # Joi validation schemas for tasks
├── middleware/
│   ├── authMiddleware.js       # Reads & verifies JWT cookie, sets req.user
│   ├── validateAuth.js         # Runs Joi auth/profile validation
│   └── validateTask.js         # Checks ObjectId, description, & Joi task rules
├── routes/
│   ├── authRoutes.js           # Maps /api/auth/* endpoints
│   ├── taskRoutes.js           # Maps /api/tasks/* endpoints
│   └── dashboardRoutes.js      # Maps /api/dashboard/* endpoints
├── controllers/
│   ├── authController.js       # HTTP req/res + cookies for auth/profile
│   ├── taskController.js       # HTTP req/res for task CRUD
│   └── dashboardController.js  # HTTP req/res for dashboard stats
├── services/
│   ├── authService.js          # Business logic: hashing, login, JWT, profile updates
│   ├── taskService.js          # Business logic: user-scoped CRUD & search/filters
│   └── dashboardService.js     # Business logic: parallel task count queries
└── server.js                   # App entry point: middleware, routes, DB startup
```

### Why Separate These Layers?
- **Routes** only declare URL paths and attach middleware + controllers.
- **Middleware** rejects bad requests (`400`) or unauthenticated requests (`401`) *before* controllers or services ever run.
- **Controllers** translate HTTP (`req.body`, `req.query`, `req.params`, `res.cookie`, status codes) without knowing MongoDB query details.
- **Services** hold all database queries, password hashing, JWT creation, and ownership rules (`statusCode` errors).
- **Models** enforce database structure, defaults, constraints, and indexes at the MongoDB level.

---

## 2. Exact Request Flow (Step by Step)

When the frontend hits any API, the request always travels through the backend in this exact order:

```text
Frontend Request
  → server.js global middleware (cors → express.json → cookieParser → logger)
  → Router (authRoutes / taskRoutes / dashboardRoutes)
  → authMiddleware (on protected routes only → verifies cookie, sets req.user)
  → Validation middleware (validateAuth / validateTask → Joi & ObjectId checks)
  → Controller (reads req data, calls Service, sends HTTP status + JSON)
  → Service (business rules + Mongoose queries)
  → Model / MongoDB (schema validation + read/write)
  → Response back to Frontend (or Global Error Handler in server.js on uncaught error)
```

*(Note on ordering: On protected routes, **`authMiddleware` runs before `validate*` middleware**—so an unauthenticated attacker gets `401` immediately without even validating or probing input rules.)*

### Flow & Cases by Endpoint

1. **Public Auth Flow (`POST /api/auth/register`, `POST /api/auth/login`):**
   - **Global middleware:** Parses JSON body (`express.json()`).
   - **`validateRegister` / `validateLogin`:** Runs Joi validation → returns `400` if missing/invalid fields.
   - **Controller (`register` / `login`):** Passes body to `authService`.
   - **Service:** Checks duplicate email (`409` on register) or verifies password with `bcrypt` (`401` on login), creates user or signs JWT.
   - **Controller response:** `201` on register; on login, sets `HttpOnly` cookie `token` and returns `200` with safe `user`.

2. **Protected Profile Flow (`GET /api/auth/me`, `PUT /api/auth/profile`, `PUT /api/auth/password`):**
   - **Global middleware:** `cookieParser()` populates `req.cookies`.
   - **`authMiddleware`:** Verifies `req.cookies.token`, loads user from MongoDB, attaches `req.user` (`401` if missing/invalid/deleted user).
   - **Validation (`validateUpdateProfile` / `validateUpdatePassword`):** Ensures at least `name` or `email` is sent on `/profile`, or `currentPassword` + `newPassword` on `/password` (`400` otherwise).
   - **Service:** Updates `name` and/or checks email uniqueness (`409`) on `/profile`; verifies `currentPassword` (`401`) and rejects identical password (`400`) before hashing on `/password`.

3. **Protected Task Flow (`GET /api/tasks`, `POST /api/tasks`, `PUT /api/tasks/:id`, `DELETE /api/tasks/:id`):**
   - **`router.use(authMiddleware)`** runs on every task route (`401` if unauthenticated).
   - **Validation (`validateCreateTask` / `validateUpdateTask` / `validateTaskId`):**
     - On `PUT`/`DELETE`, checks `ObjectId.isValid(req.params.id)` (`400` `"Invalid task ID"`).
     - On `POST`/`PUT`, rejects missing, empty, or whitespace-only `description` and runs Joi schema checks (`400`).
   - **Service (`taskService.js`):**
     - `GET`: Filters `{ user: req.user.id }`, optional case-insensitive regex `search` on `title`, `status`, and `priority`.
     - `POST`: Trims `title`, preserves raw `description`, assigns `user: req.user.id`.
     - `PUT`: Looks up `Task.findOne({ _id: taskId, user: userId })` (`404` if missing or another user's task), updates only provided fields, calls `task.save()`.
     - `DELETE`: Calls `Task.findOneAndDelete({ _id: taskId, user: userId })` (`404` if missing or another user's task).

4. **Protected Dashboard Stats Flow (`GET /api/dashboard/stats`):**
   - **`authMiddleware`** attaches `req.user`.
   - **`dashboardController.getDashboardStats`** passes `req.user.id` to `dashboardService.getStats`.
   - **`dashboardService.getStats`** executes 4 parallel `Task.countDocuments` queries for `user: userId` and returns `{ total, pending, inProgress, completed }`.

5. **Logout Flow (`POST /api/auth/logout`):**
   - Does not call `authService` or MongoDB because JWTs are stateless (`res.clearCookie("token", cookieOptions)` → `200`).

---

## 3. Data Flow Trace — Which Data Goes Where

### Trace A: How `user.id` Travels Across the Entire System

1. **Creation ([`models/User.js`](../server/models/User.js) & [`services/authService.js#L17-L20`](../server/services/authService.js#L17-L20)):**
   - MongoDB generates `_id` (`ObjectId`) when `User.create(...)` saves the user.
   - Mongoose exposes `.id` (a virtual string getter for `_id.toString()`). `register` returns `id: user.id`.
2. **JWT Signing on Login ([`services/authService.js#L38`](../server/services/authService.js#L38)):**
   - `const payload = { id: user.id, name: user.name };`
   - `jwt.sign(payload, process.env.JWT_SECRET, ...)` embeds `id` inside the signed JWT, which [`authController.js#L29`](../server/controllers/authController.js#L29) stores in the `token` cookie.
3. **JWT Verification on Protected Requests ([`middleware/authMiddleware.js#L12-L19`](../server/middleware/authMiddleware.js#L12-L19)):**
   - `const decoded = jwt.verify(token, process.env.JWT_SECRET);` recovers `decoded.id`.
   - `const user = await User.findById(decoded.id);` fetches the live user document from MongoDB and attaches `req.user = user;`.
4. **Controllers → Services → MongoDB Queries:**
   - [`authController.js#L55`](../server/controllers/authController.js#L55), [`#L66`](../server/controllers/authController.js#L66), [`#L80`](../server/controllers/authController.js#L80): Uses `req.user.id` for `/me`, `updateProfile`, and `updatePassword`.
   - [`taskController.js#L5`](../server/controllers/taskController.js#L5), [`#L17`](../server/controllers/taskController.js#L17), [`#L32`](../server/controllers/taskController.js#L32), [`#L47`](../server/controllers/taskController.js#L47): Passes `req.user.id` as `userId` into `taskService`, which writes `user: userId` on create and filters `{ user: userId }` on read/update/delete.
   - [`dashboardController.js#L5`](../server/controllers/dashboardController.js#L5): Passes `req.user.id` into `dashboardService.getStats(userId)` to count tasks where `user: userId`.

### Trace B: How `password` Is Handled (Never Exposed)

1. User sends plain `password` in `POST /api/auth/register`.
2. [`validateAuth.js`](../server/middleware/validateAuth.js) checks min length 6.
3. [`authService.js#L16`](../server/services/authService.js#L16) hashes it with `await bcrypt.hash(password, 10)` and stores only the hash in MongoDB.
4. [`models/User.js#L24`](../server/models/User.js#L24) sets `select: false`, so `User.findById` / `User.findOne` never return `password` by default.
5. Only [`authService.login#L30`](../server/services/authService.js#L30) and [`authService.updatePassword#L84`](../server/services/authService.js#L84) explicitly call `.select("+password")` so `bcrypt.compare` can verify it. No response ever includes `password`.

### Trace C: How Task `description` Preserves Formatting

1. Frontend sends `description` in `POST /api/tasks` or `PUT /api/tasks/:id`.
2. [`validateTask.js`](../server/middleware/validateTask.js) checks `body.description.trim().length === 0` only to **reject** missing/blank descriptions—it does **not** mutate `body.description`.
3. [`taskSchema.js`](../server/schema/taskSchema.js) validates `.max(500).pattern(/\S/)` without `.trim()`.
4. [`taskService.js#L44`](../server/services/taskService.js#L44) & [`#L74`](../server/services/taskService.js#L74) pass `data.description` directly, and [`models/Task.js#L22-L26`](../server/models/Task.js#L22-L26) has no `trim: true`, so newlines/indentation stay intact.

---

## 4. How JWT Works in Daymark (Header, Payload, Signature & Access vs. Refresh Tokens)

### What Is JWT and Why Use It?
A **JSON Web Token (JWT)** is a compact, cryptographically signed string (`header.payload.signature`) used for stateless authentication. Instead of storing session records in memory or a MongoDB sessions table on every request, the server signs a token at login and verifies the signature on later requests.

### The Three Parts of Our JWT
When [`authService.js#L38-L41`](../server/services/authService.js#L38-L41) calls `jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || "7d" })`, `jsonwebtoken` creates:

1. **Header** (Base64Url-encoded JSON):
   ```json
   { "alg": "HS256", "typ": "JWT" }
   ```
   Specifies HMAC-SHA256 signing.
2. **Payload** (Base64Url-encoded JSON):
   ```json
   {
     "id": "<user.id>",
     "name": "<user.name>",
     "iat": 1733800000,
     "exp": 1734404800
   }
   ```
   Contains `id` and `name` from `authService.js#L38`, plus `iat` (issued-at) and `exp` (expiration from `JWT_EXPIRES_IN=7d`). *Note: Payload is readable if decoded, never encrypted—so we never put passwords or secrets inside it.*
3. **Signature**:
   `HMACSHA256(base64Url(header) + "." + base64Url(payload), process.env.JWT_SECRET)`
   Proves the token was created by our server and has not been altered.

### Step-by-Step JWT Authorization in Code
1. **Issuing the token ([`server/services/authService.js#L38-L41`](../server/services/authService.js#L38-L41)):**
   `jwt.sign({ id: user.id, name: user.name }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || "7d" })`.
2. **Sending the token ([`server/controllers/authController.js#L29-L32`](../server/controllers/authController.js#L29-L32)):**
   Stored inside `res.cookie("token", token, { ...cookieOptions, maxAge: 7 * 24 * 60 * 60 * 1000 })`.
3. **Verifying on protected requests ([`server/middleware/authMiddleware.js#L5-L24`](../server/middleware/authMiddleware.js#L5-L24)):**
   - Line 5: Reads `req.cookies && req.cookies.token` (returns `401` if missing).
   - Line 12: Calls `jwt.verify(token, process.env.JWT_SECRET)`—checks the HMAC signature and `exp` timestamp (throws if tampered or expired → `401`).
   - Line 13–17: Calls `User.findById(decoded.id)` (returns `401` if user was deleted).
   - Line 19–20: Sets `req.user = user` and calls `next()`.

### Access Token vs. Refresh Token (Concept vs. What Daymark Implements)
- **Access Token (short-lived, e.g., 15 minutes):** Sent on every API request to authorize access to protected resources. Short lifetime limits damage if stolen.
- **Refresh Token (long-lived, e.g., 7–30 days):** Stored securely (and often tracked/revocable in the database) and used *only* at a `/refresh` endpoint to mint a new short-lived access token without forcing the user to re-enter their password.
- **Why production apps use both:** Short access tokens minimize exposure, while database-backed refresh tokens allow instant session revocation (e.g., logging out all devices or after a password change).
- **What Daymark actually implements right now:** Daymark uses a **single 7-day JWT access token** stored in the `HttpOnly` cookie named `token` ([`authService.js#L39-L41`](../server/services/authService.js#L39-L41), [`authController.js#L29-L32`](../server/controllers/authController.js#L29-L32)). **No refresh token system is implemented** (kept intentionally simple for this 3-day assignment).

---

## 5. HTTP-Only Cookies Explained

### Where Cookies Are Configured and Used
1. **CORS credentials ([`server/server.js#L14-L19`](../server/server.js#L14-L19)):** `credentials: true` allows the browser to accept `Set-Cookie` headers and send cookies back from `CLIENT_URL`.
2. **Cookie parser ([`server/server.js#L23`](../server/server.js#L23)):** `app.use(cookieParser())` parses incoming cookies into `req.cookies`.
3. **Cookie attributes ([`server/controllers/authController.js#L3-L10`](../server/controllers/authController.js#L3-L10)):**
   ```js
   const isProduction = process.env.NODE_ENV === "production";

   const cookieOptions = {
     httpOnly: true,
     secure: isProduction,
     sameSite: isProduction ? "none" : "lax",
     path: "/",
   };
   ```
   - `httpOnly: true`: Browser blocks `document.cookie` JavaScript access (protects against XSS).
   - `secure: isProduction`: `false` on `http://localhost`, `true` on `https://` in production (Vercel + Render).
   - `sameSite`: `"lax"` locally on localhost, `"none"` in production because Vercel (frontend) and Render (backend) are cross-origin domains (`sameSite: "none"` requires `secure: true`).
   - `path: "/"`: Sends the cookie for all backend routes (`/api/auth`, `/api/tasks`, `/api/dashboard`).
   - `maxAge: 7 * 24 * 60 * 60 * 1000` (line 31): Keeps the cookie for 7 days.
4. **Clearing on logout ([`server/controllers/authController.js#L45`](../server/controllers/authController.js#L45)):**
   `res.clearCookie("token", cookieOptions)` passes the exact same `cookieOptions` so browsers properly delete the cookie in both dev and production.
5. **Reading in middleware ([`server/middleware/authMiddleware.js#L5`](../server/middleware/authMiddleware.js#L5)):**
   `const token = req.cookies && req.cookies.token;`

*(Note for Phase 5: Frontend `fetch` calls in `client/src/services/apiClient.js` must pass `credentials: "include"` so the browser attaches this cookie automatically.)*

---

## 6. Extra Things Worth Knowing (Beyond the Questions Above)

1. **Startup Order ([`server/server.js#L46-L54`](../server/server.js#L46-L54)):** `connectDB().then(() => app.listen(...))` ensures the Express server never accepts API requests before MongoDB connects (and exits with code `1` if connection fails).
2. **Mongoose `.id` vs. MongoDB `_id`:**
   - On a Mongoose document (`user`), `user.id` is a built-in virtual getter returning `_id` as a string (used across `authService.js` and controllers).
   - Inside MongoDB query filters (`Task.findOne({ _id: taskId, user: userId })` in [`taskService.js#L55`](../server/services/taskService.js#L55)), `_id` is required because MongoDB stores the document primary key as `_id`.
   - When Mongoose converts `Task` documents to JSON, they serialize `_id` by default—keep that in mind when wiring the frontend in Phase 5.
3. **Database Indexes ([`server/models/Task.js#L51`](../server/models/Task.js#L51) & [`#L60-L62`](../server/models/Task.js#L60-L62)):**
   `Task.js` defines `user` index plus compound indexes `{ user: 1, status: 1 }`, `{ user: 1, priority: 1 }`, and `{ user: 1, createdAt: -1 }`, making `getTasks` filtering/sorting and `dashboardService.getStats` fast without scanning other users' tasks.
4. **How to Summarize This Backend in Your Interview:**
   > *"The backend is an Express REST API in ES Modules organized into Routes, Validation & Auth Middleware, Controllers, Services, and Mongoose Models. Users register and log in with bcrypt-hashed passwords and receive a signed JWT inside an HttpOnly cookie. Every task and dashboard endpoint runs `authMiddleware` first and filters MongoDB queries by `req.user.id`, so users can only manage and view stats for their own tasks."*
