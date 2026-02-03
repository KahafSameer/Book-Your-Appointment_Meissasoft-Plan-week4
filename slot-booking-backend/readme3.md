# Slot Booking Backend — Full Project Audit

This document is a black-box audit of the **slot-booking-backend** project. It lists detected issues, missing components, required fixes, recommended structure, dependency/config audit, and a run & debug guide. **No existing code was modified**; this is analysis and documentation only.

---

## A. Detected Issues

### A.1 Missing Files

| Item | Details |
|------|--------|
| **index.js** | `package.json` has `"main": "index.js"`, but the project root has no `index.js`. The actual entry point is `server.js`. Running `node .` or any tool that uses `main` will fail with `MODULE_NOT_FOUND` or similar. |

### A.2 Incorrect Import/Require Paths

| File | Line | Current Code | Problem |
|------|------|--------------|---------|
| **src/routes/serviceRoutes.js** | 3 | `require("../controller/serviceController")` | Folder is named **controllers** (plural), not `controller`. This causes **MODULE_NOT_FOUND** at runtime when this route file is loaded. |

### A.3 Case-Sensitivity Risks

| File | Current Require | Actual File Name | Risk |
|------|-----------------|------------------|------|
| **src/app.js** | `require("./routes/bookingRoutes")` | **BookingRoutes.js** (capital **B**) | On **Windows** this often works. On **Linux** and **macOS** the filesystem is case-sensitive, so the require can fail with **MODULE_NOT_FOUND** (e.g. `Cannot find module './routes/bookingRoutes'`). |

### A.4 Runtime Errors (e.g. MODULE_NOT_FOUND)

1. **serviceRoutes.js**  
   - If `serviceRoutes` were mounted in `app.js`, loading the app would fail because of the wrong path `../controller/serviceController` (folder should be `controllers`).

2. **bookingRoutes**  
   - With the current filename `BookingRoutes.js`, `require("./routes/bookingRoutes")` in `app.js` will fail on case-sensitive systems (Linux/macOS).

3. **index.js**  
   - Any script or tool that uses `package.json`’s `"main": "index.js"` will fail because `index.js` does not exist.

### A.5 Incomplete or Empty Files

- No source files are empty. All controllers, models, routes, and middleware contain logic.
- **app.js** is functionally incomplete: it only mounts `authRoutes` and `bookingRoutes`; **serviceRoutes** and **slotRoutes** are never required or mounted, so `/api/services` and `/api/slots` do not exist.

### A.6 Broken Route → Controller Connections

| Route File | Issue |
|------------|--------|
| **src/routes/serviceRoutes.js** | Uses `const auth = require("../middleware/authMiddleware")` and then `router.post("/", auth, createService)`. `authMiddleware.js` exports **named** export `authenticate` (e.g. `exports.authenticate = ...`), not a default. So `auth` is the whole module object `{ authenticate: [Function] }`, not a function. Express expects middleware to be a function `(req, res, next)`. Using `auth` as middleware will cause a runtime error (e.g. "auth is not a function" or invalid middleware). |
| **src/routes/slotRoutes.js** | Same pattern: `const auth = require("../middleware/authMiddleware")` and `router.post("/", auth, createSlot)`. Same bug: `auth` must be `auth.authenticate` or the route must use a destructured `authenticate`. |

---

## B. Missing Components

### B.1 Controllers Referenced but Not Wired / Broken

- **serviceController** and **slotController** exist and are implemented.
- **serviceRoutes.js** references them but:  
  - Uses wrong path `../controller/serviceController` (should be `../controllers/serviceController`).  
  - So the controller is “referenced” but the require is broken.
- **serviceRoutes** and **slotRoutes** are **never required or mounted in app.js**, so their controllers are never reached in the current setup.

### B.2 Routes Without Mounting (Unreachable)

| Route File | Intended Base Path | Mounted in app.js? |
|------------|--------------------|---------------------|
| src/routes/serviceRoutes.js | e.g. `/api/services` | **No** |
| src/routes/slotRoutes.js     | e.g. `/api/slots`   | **No** |

So the **service** and **slot** routes are implemented but never registered; their endpoints are unreachable.

### B.3 Models

All referenced models exist and are implemented:

- **User** — `src/models/User.js`
- **Booking** — `src/models/Booking.js`
- **Service** — `src/models/Service.js`
- **Slot** — `src/models/Slot.js`

No missing models.

### B.4 Middleware

- **authMiddleware.js** exists and exports `authenticate`.
- No other middleware files are referenced. Nothing missing.

### B.5 Environment Variables

The codebase expects these variables (used in **src/config/db.js**, **src/controllers/authController.js**, **src/middleware/authMiddleware.js**, and **server.js**):

| Variable    | Used In                    | Required | Notes                    |
|------------|-----------------------------|----------|---------------------------|
| **MONGO_URI** | db.js                      | **Yes**  | MongoDB connection string |
| **JWT_SECRET** | authController, authMiddleware | **Yes**  | Secret for JWT signing/verify |
| **PORT**   | server.js                   | No       | Optional; default 5000    |

If `.env` is missing or any of **MONGO_URI** or **JWT_SECRET** is missing/empty, the server will either fail to connect to MongoDB or fail on auth (register/login or protected routes).

---

## C. Required Fixes (Step-by-Step)

Apply these in order to stabilize the backend without changing business logic.

### C.1 Fix serviceRoutes.js Controller Path and Middleware

**File:** `src/routes/serviceRoutes.js`

- Change the controller require from:
  - **From:** `require("../controller/serviceController")`
  - **To:** `require("../controllers/serviceController")`
- Fix auth middleware usage so a **function** is passed, not the whole module:
  - **From:** `const auth = require("../middleware/authMiddleware");` and `router.post("/", auth, createService);`
  - **To (option 1):**  
    `const { authenticate } = require("../middleware/authMiddleware");`  
    then use `authenticate` in routes, e.g. `router.post("/", authenticate, createService);`
  - **To (option 2):**  
    Keep `const auth = require("../middleware/authMiddleware");` and use `auth.authenticate` in routes, e.g. `router.post("/", auth.authenticate, createService);`

### C.2 Fix slotRoutes.js Middleware Usage

**File:** `src/routes/slotRoutes.js`

- Same as above: ensure the route uses the **function** `authenticate`, not the module object:
  - **From:** `const auth = require("../middleware/authMiddleware");` and `router.post("/", auth, createSlot);`
  - **To:**  
    `const { authenticate } = require("../middleware/authMiddleware");`  
    and use `authenticate` in the route, e.g. `router.post("/", authenticate, createSlot);`  
  - Or use `auth.authenticate` if you keep the `auth` require.

### C.3 Resolve bookingRoutes Case Sensitivity

**Option A (recommended):** Rename the file to match the require (all lowercase).

- Rename **BookingRoutes.js** → **bookingRoutes.js** (lowercase `b`).
- Then `require("./routes/bookingRoutes")` in `app.js` is correct on all platforms.

**Option B:** Keep the filename and change the require in **src/app.js** to match the exact filename:

- **From:** `const bookingRoutes = require("./routes/bookingRoutes");`
- **To:** `const bookingRoutes = require("./routes/BookingRoutes");`

Option A is better for cross-platform and consistency (lowercase filenames for modules).

### C.4 Mount Service and Slot Routes in app.js

**File:** `src/app.js`

- Add requires (after the existing route requires):
  - `const serviceRoutes = require("./routes/serviceRoutes");`
  - `const slotRoutes = require("./routes/slotRoutes");`
- Mount them (after the existing `app.use` lines):
  - `app.use("/api/services", serviceRoutes);`
  - `app.use("/api/slots", slotRoutes);`

Only do this **after** fixing the require path and middleware in `serviceRoutes.js` (C.1), otherwise loading the app may throw MODULE_NOT_FOUND or "auth is not a function".

### C.5 package.json Entry Point and Scripts

**File:** `package.json`

- **main:** Either:
  - Change `"main": "index.js"` to `"main": "server.js"`, or
  - Add a minimal `index.js` at project root that only does:  
    `require("./server.js");`  
    (so `main` stays `index.js`).
- **scripts:** Add at least:
  - `"start": "node server.js"`
  - `"dev": "nodemon server.js"`  
  so the server can be started with `npm start` or `npm run dev` and nodemon is usable.

### C.6 Dotenv Load Order (Best Practice)

**File:** `server.js`

- Load environment variables **before** any other local requires that might read `process.env`:
  - Move `require("dotenv").config();` to the **top** of the file (e.g. line 1).
  - Then: `const app = require("./src/app");` and `const connectDB = require("./src/config/db");`  
  This avoids subtle bugs if future code reads env at load time.

### C.7 Minimal Dummy / Placeholder (Only If You Add index.js)

If you add `index.js` at project root to satisfy `main`:

**File:** `index.js` (at project root)

```js
require("dotenv").config();
require("./server.js");
```

Or simply:

```js
require("./server.js");
```

if `server.js` already calls `require("dotenv").config()` at the top. This prevents "cannot find module" when something runs the package entry point.

---

## D. Recommended Backend Structure

Recommended Express.js layout for this project (auth, booking, services, slots):

```
slot-booking-backend/
├── .env
├── .gitignore
├── package.json
├── server.js                 # Entry: load env, connect DB, start app
├── index.js                  # Optional: redirect to server.js for "main"
└── src/
    ├── app.js                # Express app: middleware + route mounting
    ├── config/
    │   └── db.js             # MongoDB connection
    ├── controllers/
    │   ├── authController.js
    │   ├── bookingController.js
    │   ├── serviceController.js
    │   └── slotController.js
    ├── middleware/
    │   └── authMiddleware.js
    ├── models/
    │   ├── User.js
    │   ├── Booking.js
    │   ├── Service.js
    │   └── Slot.js
    └── routes/
        ├── authRoutes.js
        ├── bookingRoutes.js   # lowercase for cross-platform
        ├── serviceRoutes.js
        └── slotRoutes.js
```

- **Auth:** `src/controllers/authController.js`, `src/routes/authRoutes.js`, `src/middleware/authMiddleware.js`, `src/models/User.js`. Mount under `/api/auth`.
- **Booking:** `src/controllers/bookingController.js`, `src/routes/bookingRoutes.js`, `src/models/Booking.js`. Mount under `/api/bookings`. Uses User (via middleware) and Slot/Service.
- **Services:** `src/controllers/serviceController.js`, `src/routes/serviceRoutes.js`, `src/models/Service.js`. Mount under `/api/services`.
- **Slots:** `src/controllers/slotController.js`, `src/routes/slotRoutes.js`, `src/models/Slot.js`. Mount under `/api/slots`.

Keep route filenames **lowercase** (e.g. `bookingRoutes.js`) to avoid case-sensitivity issues. Keep all route files in one `routes/` folder and all controllers in one `controllers/` folder.

---

## E. Dependency & Config Audit

### E.1 npm Packages

**Current dependencies in package.json:**

- express  
- mongoose  
- bcryptjs  
- jsonwebtoken  
- cors  
- dotenv  

**DevDependencies:** nodemon  

No missing packages for the current code: Express, MongoDB (mongoose), auth (bcryptjs, jsonwebtoken), CORS, and env loading are covered.

### E.2 package.json Issues

| Issue | Location | Recommendation |
|-------|----------|----------------|
| **main** points to non-existent file | `"main": "index.js"` | Set `"main": "server.js"` or add `index.js` that requires `server.js`. |
| No **start** script | `scripts` | Add `"start": "node server.js"`. |
| No **dev** script | `scripts` | Add `"dev": "nodemon server.js"` so nodemon is used for development. |

### E.3 Nodemon / server.js / app.js Linkage

- **server.js** correctly requires `./src/app` and `./src/config/db`, starts the server with `app.listen(PORT, ...)`.
- **app.js** is the Express app and is exported; no linkage bug.
- **Nodemon** is installed but not wired: there is no `dev` script. To use it, run `npx nodemon server.js` or add the `dev` script above.

---

## F. Run & Debug Guide

### F.1 How to Safely Start the Server

1. **Environment**
   - Create or edit `.env` in the project root with at least:
     - `MONGO_URI=<your-mongodb-connection-string>`
     - `JWT_SECRET=<your-secret-string>`
   - Optionally: `PORT=5000` (or omit to use default 5000).

2. **Install dependencies**
   - `npm install`

3. **Start**
   - `node server.js`  
   - Or, after adding the script: `npm start`  
   - For auto-restart: `npx nodemon server.js` or `npm run dev` (after adding the script).

4. **Before mounting service/slot routes**
   - If `app.js` still does not require or mount `serviceRoutes` and `slotRoutes`, the app may start without errors (no broken require from app.js).
   - If you mount `serviceRoutes` before fixing the path in `serviceRoutes.js`, the server will crash on load (MODULE_NOT_FOUND). So apply **C.1** before **C.4**.

### F.2 Common Errors and How to Fix Them

| Error | Cause | Fix |
|-------|--------|-----|
| `Cannot find module './routes/bookingRoutes'` | Case-sensitive OS; file is `BookingRoutes.js`. | Rename to `bookingRoutes.js` or change require to `./routes/BookingRoutes`. |
| `Cannot find module '../controller/serviceController'` | Wrong path in `serviceRoutes.js`. | Use `../controllers/serviceController`. |
| `auth is not a function` (when hitting service/slot POST) | `auth` is the middleware module object, not `authenticate`. | Use `const { authenticate } = require(...)` and pass `authenticate` as middleware. |
| `MongoDB connection error` / `process.exit(1)` | Missing or wrong `MONGO_URI`, or DB not running. | Set correct `MONGO_URI` in `.env`; ensure MongoDB is reachable. |
| `JsonWebTokenError` / "Invalid token" on login or protected routes | Missing or wrong `JWT_SECRET`. | Set `JWT_SECRET` in `.env` and keep it consistent. |
| `Error: listen EADDRINUSE :::5000` | Port 5000 already in use. | Change `PORT` in `.env` or stop the process using 5000. |
| `npm start` does nothing or fails | No `start` script or `main` points to missing file. | Add `"start": "node server.js"` and fix `main` (see C.5). |

### F.3 Order in Which Fixes Should Be Applied

1. **Dotenv first (optional but recommended):** In `server.js`, move `require("dotenv").config();` to the top.
2. **serviceRoutes.js:** Fix controller path to `../controllers/serviceController` and middleware to use `authenticate` (C.1).
3. **slotRoutes.js:** Fix middleware to use `authenticate` (C.2).
4. **Booking routes case:** Rename `BookingRoutes.js` to `bookingRoutes.js` (or update require in `app.js`) (C.3).
5. **app.js:** Mount `serviceRoutes` and `slotRoutes` (C.4).
6. **package.json:** Fix `main` and add `start` and `dev` scripts (C.5).
7. **Optional:** Add root `index.js` if you keep `"main": "index.js"` (C.7).

After step 5, all four route groups (auth, bookings, services, slots) will be registered and the app should run without the documented require/middleware errors. After step 6, `npm start` and `npm run dev` will work as expected.

---

*End of audit document. No code in the project was modified; all recommendations are to be applied manually.*
