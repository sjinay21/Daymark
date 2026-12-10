# Daymark Backend — API Reference, Validation, Security & Senior Review

This document explains every API endpoint implemented in `e:\projects\Daymark\server`, the data sent and received, all controller/service edge cases, middleware responsibilities, HTTP methods, security barriers against attacks, and senior developer recommendations before moving to Phase 5 (Frontend Integration).

---

## 1. Complete API Reference (With File Locations & Justification)

All routes are mounted in [`server/server.js`](../server/server.js#L31-L34):
- `/api/auth` → [`server/routes/authRoutes.js`](../server/routes/authRoutes.js)
- `/api/tasks` → [`server/routes/taskRoutes.js`](../server/routes/taskRoutes.js)
- `/api/dashboard` → [`server/routes/dashboardRoutes.js`](../server/routes/dashboardRoutes.js)

### A. Authentication & Account APIs

| Endpoint | Method | Middleware | Controller & Service | Request Body | Success Response | Why It Exists & Data Justification |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `/api/auth/register` | `POST` | `validateRegister` | `authController.register` ([`authController.js#L12-L22`](../server/controllers/authController.js#L12-L22))<br>`authService.register` ([`authService.js#L5-L26`](../server/services/authService.js#L5-L26)) | `{ name, email, password }` | `201`: `{ message, user: { id, name, email, createdAt, updatedAt } }` | Creates a new user account in MongoDB. Returns only safe fields (never `password`) and does not auto-login so registration and login stay separate. |
| `/api/auth/login` | `POST` | `validateLogin` | `authController.login` ([`authController.js#L24-L41`](../server/controllers/authController.js#L24-L41))<br>`authService.login` ([`authService.js#L28-L52`](../server/services/authService.js#L28-L52)) | `{ email, password }` | `200`: `{ message, user }`<br>+ sets `HttpOnly` cookie `token` | Verifies credentials and issues a signed JWT inside an `HttpOnly` cookie rather than JSON so JavaScript (`XSS`) cannot read the token. |
| `/api/auth/logout` | `POST` | None | `authController.logout` ([`authController.js#L43-L50`](../server/controllers/authController.js#L43-L50)) | None | `200`: `{ message: "Logout successful" }`<br>+ clears `token` cookie | Clears the browser's `token` cookie using matching `cookieOptions`. Works even if the cookie is missing or expired. |
| `/api/auth/me` | `GET` | `authMiddleware` | `authController.getCurrentUser` ([`authController.js#L52-L62`](../server/controllers/authController.js#L52-L62)) | Cookie `token` | `200`: `{ user: { id, name, email, createdAt, updatedAt } }` | Lets the frontend verify if a user session is active on page reload and load safe profile info from `req.user`. |
| `/api/auth/profile` | `PUT` | `authMiddleware`, `validateUpdateProfile` | `authController.updateProfile` ([`authController.js#L64-L74`](../server/controllers/authController.js#L64-L74))<br>`authService.updateProfile` ([`authService.js#L54-L82`](../server/services/authService.js#L54-L82)) | `{ name }` or `{ email }` or `{ name, email }` | `200`: `{ message, user }` | Supports the Settings page when the user updates only `name`, only `email`, or both in one request. |
| `/api/auth/password` | `PUT` | `authMiddleware`, `validateUpdatePassword` | `authController.updatePassword` ([`authController.js#L76-L88`](../server/controllers/authController.js#L76-L88))<br>`authService.updatePassword` ([`authService.js#L83-L105`](../server/services/authService.js#L83-L105)) | `{ currentPassword, newPassword }` | `200`: `{ message: "Password updated successfully" }` | Lets an authenticated user change their password only after proving they know `currentPassword`. |

### B. Task Management APIs (All Protected by `authMiddleware`)

Mounted in [`server/routes/taskRoutes.js`](../server/routes/taskRoutes.js#L12-L17) (`router.use(authMiddleware)` applies to all 4 routes).

| Endpoint | Method | Middleware | Controller & Service | Request Data | Success Response | Why It Exists & Data Justification |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `/api/tasks` | `GET` | `authMiddleware` | `taskController.getTasks` ([`taskController.js#L3-L13`](../server/controllers/taskController.js#L3-L13))<br>`taskService.getTasks` ([`taskService.js#L3-L23`](../server/services/taskService.js#L3-L23)) | Query params (optional): `search`, `status`, `priority` | `200`: `{ success: true, tasks: [...] }` | Returns only the logged-in user's tasks sorted newest-first (`createdAt: -1`). Supports combined title search and status/priority filtering on the server. |
| `/api/tasks` | `POST` | `authMiddleware`, `validateCreateTask` | `taskController.createTask` ([`taskController.js#L15-L26`](../server/controllers/taskController.js#L15-L26))<br>`taskService.createTask` ([`taskService.js#L41-L52`](../server/services/taskService.js#L41-L52)) | Body: `{ title, description, priority?, dueDate?, status? }` | `201`: `{ success: true, message, task }` | Creates a task owned by `req.user.id`. `user` is never accepted from `req.body` so users cannot create tasks under someone else's ID. |
| `/api/tasks/:id` | `PUT` | `authMiddleware`, `validateUpdateTask` | `taskController.updateTask` ([`taskController.js#L28-L43`](../server/controllers/taskController.js#L28-L43))<br>`taskService.updateTask` ([`taskService.js#L54-L88`](../server/services/taskService.js#L54-L88)) | Param `:id`<br>Body: at least one of `title`, `description`, `priority`, `dueDate`, `status` | `200`: `{ success: true, message, task }` | Updates only fields provided on a task owned by `req.user.id`. Preserves exact `description` formatting without trimming. |
| `/api/tasks/:id` | `DELETE` | `authMiddleware`, `validateTaskId` | `taskController.deleteTask` ([`taskController.js#L45-L55`](../server/controllers/taskController.js#L45-L55))<br>`taskService.deleteTask` ([`taskService.js#L90-L100`](../server/services/taskService.js#L90-L100)) | Param `:id` | `200`: `{ success: true, message }` | Deletes a task only if both `_id` and `user` match `req.user.id`. |

### C. Dashboard Statistics API

| Endpoint | Method | Middleware | Controller & Service | Request Data | Success Response | Why It Exists & Data Justification |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `/api/dashboard/stats` | `GET` | `authMiddleware` | `dashboardController.getDashboardStats` ([`dashboardController.js#L3-L13`](../server/controllers/dashboardController.js#L3-L13))<br>`dashboardService.getStats` ([`dashboardService.js#L3-L17`](../server/services/dashboardService.js#L3-L17)) | Cookie `token` | `200`: `{ success: true, stats: { total, pending, inProgress, completed } }` | Computes live counts directly from MongoDB `Task.countDocuments` for `req.user.id`—no task bodies are sent, only the 4 numbers needed by the dashboard cards. |

---

## 2. All Cases Checked in Controllers & Services (With Justification)

### Service Layer Cases (`server/services/`)

1. **`authService.register` ([`authService.js#L5-L26`](../server/services/authService.js#L5-L26)):**
   - **Trims `name` & normalizes `email` (`trim().toLowerCase()`):** Prevents duplicate accounts like `User@Mail.com` vs `user@mail.com`.
   - **Duplicate email check (`User.findOne({ email })` -> `409`):** Fails cleanly with HTTP `409 Conflict` before hashing/inserting.
   - **Password hashing (`bcrypt.hash(password, 10)`):** Never stores plain-text passwords in MongoDB.

2. **`authService.login` ([`authService.js#L28-L52`](../server/services/authService.js#L28-L52)):**
   - **Normalizes email & uses `.select("+password")`:** Because `User.js` sets `select: false` on `password`, `.select("+password")` is explicitly needed to verify the password.
   - **Combined invalid email or wrong password check (`401` `"Invalid email or password"`):** Uses one generic message so attackers cannot enumerate which emails are registered.
   - **Signs JWT `{ id: user.id, name: user.name }`:** Keeps the payload small and safe (no password or sensitive fields).

3. **`authService.updateProfile` ([`authService.js#L54-L82`](../server/services/authService.js#L54-L82)):**
   - **User not found (`404`):** Defensive check in case the account was deleted.
   - **Partial update (`if (data.name !== undefined)` / `if (data.email !== undefined)`):** Handles updating only `name`, only `email`, or both.
   - **Email conflict check (`existingUser && existingUser.id !== user.id` -> `409`):** Allows saving your own unchanged email without a false conflict, while blocking stealing another user's email.

4. **`authService.updatePassword` ([`authService.js#L83-L105`](../server/services/authService.js#L83-L105)):**
   - **Fetches `.select("+password")` & checks `user` (`404`):** Needed to compare against the stored bcrypt hash.
   - **Verifies `currentPassword` (`401`):** Ensures someone using an unattended logged-in browser cannot change the password without knowing the old one.
   - **Prevents reusing same password (`currentPassword === newPassword` -> `400`):** Enforces an actual password change.

5. **`taskService.getTasks` ([`taskService.js#L3-L23`](../server/services/taskService.js#L3-L23)):**
   - **Always scopes `{ user: userId }`:** Guarantees one user never sees another user's tasks.
   - **Escapes regex special characters in `search`:** Prevents crashes or ReDoS if a user types characters like `(`, `[`, or `*` in the search box.
   - **Ignores `"All"` for `status` and `priority`:** Matches the frontend's `"All Statuses"` / `"All Priorities"` dropdown value cleanly.

6. **`taskService.createTask` ([`taskService.js#L41-L52`](../server/services/taskService.js#L41-L52)):**
   - **Trims `title`, stores `description` raw (untrimmed):** Preserves intentional line breaks and formatting in descriptions.
   - **Defaults `priority` (`"Medium"`), `status` (`"Pending"`), `dueDate` (`null`), and forces `user: userId`:** Prevents missing optional fields or client-spoofed ownership.

7. **`taskService.updateTask` ([`taskService.js#L54-L88`](../server/services/taskService.js#L54-L88)):**
   - **Ownership query `Task.findOne({ _id: taskId, user: userId })` -> `404`:** Rejects both non-existent IDs and tasks belonging to another user with the same `404` `"Task not found"` (so attackers don't learn whether an ID belongs to another user).
   - **Explicit `if (data.<field> !== undefined)` per field:** Ensures updating one field (e.g., `status`) never wipes other fields, and passing `description` keeps original formatting.
   - **No `&&` / `||` shortcuts on update flags:** Keeps updates predictable for falsy values like `dueDate: null`.

8. **`taskService.deleteTask` ([`taskService.js#L90-L100`](../server/services/taskService.js#L90-L100)):**
   - **Atomic `Task.findOneAndDelete({ _id: taskId, user: userId })` -> `404`:** Deletes only if the task exists AND belongs to the logged-in user.

9. **`dashboardService.getStats` ([`dashboardService.js#L3-L17`](../server/services/dashboardService.js#L3-L17)):**
   - **Runs 4 parallel `Task.countDocuments` queries via `Promise.all`:** Faster than sequential `await`s, scoped strictly to `{ user: userId }`, and backed by the `{ user: 1, status: 1 }` index in [`Task.js`](../server/models/Task.js#L60).

### Controller Layer Cases (`server/controllers/`)

- **Every async controller (`authController.js`, `taskController.js`, `dashboardController.js`):** Wraps service calls in `try/catch` and responds with `error.statusCode || 500` so expected business/validation errors (`400`, `401`, `404`, `409`) return their exact status code and unexpected database failures fall back cleanly to `500`.
- **`authController.login`:** Spreads `cookieOptions` and sets `maxAge: 7 * 24 * 60 * 60 * 1000` (7 days), returning `user` without `token` in the JSON body.
- **`authController.logout`:** Calls `res.clearCookie("token", cookieOptions)` unconditionally (works even without a valid cookie).

---

## 3. Middleware Used & Why Each One Is Used

| Middleware | File Location | Purpose |
| :--- | :--- | :--- |
| `cors({ origin, credentials: true })` | [`server/server.js#L14-L19`](../server/server.js#L14-L19) | Allows the Next.js frontend (`CLIENT_URL`) to call the Express API across ports/domains and allows cookies (`credentials: true`) to be sent and saved. |
| `express.json()` | [`server/server.js#L22`](../server/server.js#L22) | Parses incoming JSON request bodies into `req.body`. |
| `cookieParser()` | [`server/server.js#L23`](../server/server.js#L23) | Parses incoming `Cookie` headers into `req.cookies` so `authMiddleware` can read `req.cookies.token`. |
| Request logger `(req, res, next)` | [`server/server.js#L26-L29`](../server/server.js#L26-L29) | Logs `METHOD URL` in the server console for easy debugging. |
| Global error handler `(err, req, res, next)` | [`server/server.js#L37-L43`](../server/server.js#L37-L43) | Safety net catching middleware/Express errors (e.g., malformed JSON body) and returning clean JSON instead of HTML stack traces. |
| `validateRegister`, `validateLogin`, `validateUpdateProfile`, `validateUpdatePassword` | [`server/middleware/validateAuth.js`](../server/middleware/validateAuth.js) | Runs Joi schemas from [`userSchema.js`](../server/schema/userSchema.js) before controller/DB work, returning `400` on invalid input. |
| `authMiddleware` | [`server/middleware/authMiddleware.js`](../server/middleware/authMiddleware.js) | Protects `/api/auth/me`, `/profile`, `/password`, `/api/tasks*`, and `/api/dashboard/stats` by verifying the JWT cookie and loading `req.user`. |
| `validateCreateTask`, `validateUpdateTask`, `validateTaskId` | [`server/middleware/validateTask.js`](../server/middleware/validateTask.js) | Rejects missing/empty/whitespace-only `description`, validates Joi task rules from [`taskSchema.js`](../server/schema/taskSchema.js), and validates `:id` with `mongoose.Types.ObjectId.isValid` to prevent Mongoose `CastError` 500s. |

---

## 4. HTTP Methods Used (and HTTP vs. HTTPS)

- **Transport protocol:** Locally the app runs over **HTTP** (`http://localhost:3000` ↔ `http://localhost:5000`) with `secure: false` cookies; in production (Vercel + Render) both run over **HTTPS** with `NODE_ENV=production` (`secure: true`, `sameSite: "none"`).
- **HTTP Verbs used:**
  - **`GET`** (`/api/auth/me`, `/api/tasks`, `/api/dashboard/stats`): Read-only operations that do not modify data.
  - **`POST`** (`/api/auth/register`, `/api/auth/login`, `/api/auth/logout`, `/api/tasks`): Creating resources (users, tasks) or triggering session actions (login/logout) with a request body.
  - **`PUT`** (`/api/auth/profile`, `/api/auth/password`, `/api/tasks/:id`): Updating existing user or task records.
  - **`DELETE`** (`/api/tasks/:id`): Permanently removing a task record.

---

## 5. Senior Developer Recommendations (For a Fresher-Friendly Codebase)

1. **Phase 5 Frontend Alignment Checklist:**
   - Your current [`client/src/services/apiClient.js`](../client/src/services/apiClient.js) reads `localStorage` (`Authorization: Bearer ...`). Because the backend uses `HttpOnly` cookies, switch `fetch` in `apiClient.js` to include `credentials: "include"` and remove `localStorage` token handling.
   - Task documents returned by MongoDB/Mongoose have `_id` (whereas [`client/src/components/tasks/TaskList.js`](../client/src/components/tasks/TaskList.js) currently keys on `task.id`). Normalize or read `task._id || task.id` and format ISO `dueDate` strings (`YYYY-MM-DD`) when opening the edit modal.
   - On the frontend, `TaskModal.js` requires `dueDate` and `description`, while the backend allows `dueDate` to be optional—that's fine (frontend can be stricter than backend), just ensure both agree on `title` (min 2, max 120) and `description` (max 500, non-whitespace).
2. **Match Cookie `maxAge` with `JWT_EXPIRES_IN`:** Currently [`authService.js#L40`](../server/services/authService.js#L40) uses `process.env.JWT_EXPIRES_IN || "7d"` while [`authController.js#L31`](../server/controllers/authController.js#L31) hardcodes `maxAge: 7 * 24 * 60 * 60 * 1000`. If you ever change `JWT_EXPIRES_IN` in `.env`, remember to update `maxAge` to match.
3. **Clean Up Commented `OLD IMPLEMENTATION` Blocks Before Submission:** Leaving old commented code is helpful while reviewing with me, but before submitting the GitHub URL to the company, remove dead commented blocks so the repo looks clean and production-ready.
4. **Add Security Hardening Later (Optional Post-Assignment):**
   - `express-rate-limit` on `/api/auth/login` and `/api/auth/register` to block brute-force password guessing.
   - `helmet` middleware in `server.js` for standard HTTP security headers.
   - MongoDB query sanitization if expanding query inputs in the future.
5. **Never Commit `.env`:** Confirm `git status` never shows `server/.env` or `client/.env.local` before pushing to GitHub, and document every key in `README.md`.

---

## 6. Security Barriers — What a Hacker Faces (and Honest Gaps)

### Barriers Implemented Today

| Attack Type | How Daymark Blocks It | File Location |
| :--- | :--- | :--- |
| **XSS Token Theft (`document.cookie`)** | JWT is stored in an `HttpOnly` cookie (`httpOnly: true`), so client-side JavaScript cannot read it. | [`authController.js#L5-L10`](../server/controllers/authController.js#L5-L10) |
| **Forged / Tampered JWT** | `jwt.verify(token, process.env.JWT_SECRET)` rejects any modified or unsigned token with `401`. | [`authMiddleware.js#L12`](../server/middleware/authMiddleware.js#L12) |
| **Plain-Text Password Leak** | Passwords are salted & hashed with `bcryptjs` (cost 10) and `User.js` sets `select: false` so hashes never appear in normal queries or responses. | [`User.js#L24`](../server/models/User.js#L24), [`authService.js#L16`](../server/services/authService.js#L16) |
| **IDOR (Accessing Another User's Tasks)** | Every task query, update, and delete filters by `{ _id: taskId, user: userId }` using `req.user.id` from the verified JWT—never from `req.body`. | [`taskService.js#L55`](../server/services/taskService.js#L55), [`taskService.js#L91`](../server/services/taskService.js#L91) |
| **Account Enumeration on Login** | Missing user and wrong password both return the identical `401` `"Invalid email or password"`. | [`authService.js#L33-L37`](../server/services/authService.js#L33-L37) |
| **Invalid Input / Type Confusion / CastError Crashes** | Joi schemas validate body types/lengths/enums, `validateTask.js` checks `ObjectId.isValid(:id)` and whitespace-only descriptions, returning `400`. | [`validateAuth.js`](../server/middleware/validateAuth.js), [`validateTask.js`](../server/middleware/validateTask.js) |
| **Regex Denial of Service (ReDoS) in Search** | Special regex characters in `?search=` are escaped before creating the MongoDB `$regex`. | [`taskService.js#L7-L10`](../server/services/taskService.js#L7-L10) |
| **Unauthorized Cross-Origin Browser Calls** | `cors` restricts browser access to `CLIENT_URL` (`http://localhost:3000` locally). | [`server.js#L14-L19`](../server/server.js#L14-L19) |

### Honest Gaps to Be Aware Of (Good to Know for Interviews)
- **No Rate Limiting yet:** Unlimited failed attempts on `/api/auth/login` are not throttled yet.
- **Stateless Logout / Password Change:** Because JWTs are stateless and there is no token blacklist or `tokenVersion`, an already-stolen cookie stays valid until its 7-day `exp` expires even after `/logout` or `/password`.
- **Cross-Site CSRF in Production:** When deployed across two different domains (`vercel.app` ↔ `onrender.com`), `sameSite: "none"` allows cross-site cookie attachment; adding CSRF tokens or hosting API under the same parent domain would harden that further.
