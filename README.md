# Slot Booking System

Full-stack slot booking application with **Node.js + Express + MongoDB** backend and **React + Tailwind** frontend. Includes JWT authentication, admin vs client panels, and CRUD for Services, Slots, and Bookings.

---

## Project Structure

```
Booking-system-app/
├── slot-booking-backend/     # Node.js + Express + MongoDB API
│   ├── server.js
│   ├── src/
│   │   ├── app.js
│   │   ├── config/db.js
│   │   ├── controllers/      # auth, service, slot, booking
│   │   ├── middleware/       # authMiddleware, adminMiddleware
│   │   ├── models/           # User, Service, Slot, Booking
│   │   └── routes/           # auth, services, slots, bookings
│   ├── scripts/seed.js
│   ├── .env.example
│   └── package.json
│
├── slot-booking-frontend/    # React + Tailwind SPA
│   ├── public/
│   ├── src/
│   │   ├── api/axios.js     # API client + 401 interceptor
│   │   ├── components/       # Navbar, ProtectedRoute
│   │   ├── context/AuthContext.jsx
│   │   └── pages/            # Login, Register, Dashboard, Services, Slots, Bookings
│   ├── .env.example
│   └── package.json
│
└── README.md                 # This file
```

---

## Prerequisites

- **Node.js** (v18+)
- **MongoDB** (local or Atlas)
- **npm** or **yarn**

---

## 1. Backend Setup

```bash
cd slot-booking-backend
```

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Environment variables**

   Copy `.env.example` to `.env` and set:

   ```env
   MONGO_URI=mongodb://localhost:27017/slot-booking
   JWT_SECRET=your-super-secret-jwt-key-change-in-production
   PORT=5000
   ```

3. **Seed database (optional)**

   Creates admin user, client user, services, and slots:

   ```bash
   npm run seed
   ```

   **Seeded users:**

   - Admin: `admin@example.com` / `admin123`
   - Client: `client@example.com` / `user123`

4. **Run backend**

   ```bash
   npm run dev
   ```

   Server runs at **http://localhost:5000**.

---

## 2. Frontend Setup

```bash
cd slot-booking-frontend
```

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Environment (optional)**

   Copy `.env.example` to `.env` if the API is not at `http://localhost:5000`:

   ```env
   REACT_APP_API_URL=http://localhost:5000/api
   ```

3. **Run frontend**

   ```bash
   npm start
   ```

   App runs at **http://localhost:3000**.

---

## Admin Login – Step by Step (Admin panel login kaise karein)

Agar **admin@example.com** / **admin123** se login nahi ho raha, to zyada tar **admin user database mein nahi hota** — iske liye **seed script chalana zaroori hai**.

1. **MongoDB** chal raha ho (local ya Atlas).
2. **Backend folder** mein jao: `cd slot-booking-backend`
3. **`.env`** banao (`.env.example` copy karo): `MONGO_URI`, `JWT_SECRET`, `PORT` set karo.
4. **Seed chalao** (admin + client user + services + slots banenge):
   ```bash
   npm run seed
   ```
   Output: `Users created: admin@example.com / admin123, client@example.com / user123`
5. **Backend start karo:** `npm run dev` (port 5000)
6. **Frontend start karo:** `cd slot-booking-frontend` → `npm start` (port 3000)
7. Browser mein **http://localhost:3000** → **Login** par jao.
8. **Email:** `admin@example.com` | **Password:** `admin123` → **Login** dabao.

Login ke baad navbar mein **"Admin"** badge dikhega; Services/Slots par add forms aur Bookings par saari bookings dikhengi.

**Detail guide (troubleshooting):** `slot-booking-frontend/ADMIN-LOGIN-GUIDE.md`

---

## 3. API Endpoints

| Method | Endpoint | Auth | Role | Description |
|--------|----------|------|------|-------------|
| POST | `/api/auth/register` | No | - | Register (name, email, password) |
| POST | `/api/auth/login` | No | - | Login (email, password) → token + user |
| GET | `/api/services` | No | - | List services |
| GET | `/api/services/:id` | No | - | Get one service |
| POST | `/api/services` | JWT | Admin | Create service (name, description) |
| PUT | `/api/services/:id` | JWT | Admin | Update service |
| DELETE | `/api/services/:id` | JWT | Admin | Delete service (fails if has slots/bookings) |
| GET | `/api/slots` | No | - | List slots (populated with service) |
| GET | `/api/slots/:id` | No | - | Get one slot |
| POST | `/api/slots` | JWT | Admin | Create slot (service, startTime, endTime) |
| PUT | `/api/slots/:id` | JWT | Admin | Update slot |
| DELETE | `/api/slots/:id` | JWT | Admin | Delete slot (fails if booked) |
| GET | `/api/bookings` | JWT | - | List bookings (admin: all, client: own) |
| POST | `/api/bookings` | JWT | - | Create booking (slotId, serviceId) |
| DELETE | `/api/bookings/:id` | JWT | - | Cancel booking (own or admin) |

**Auth header:** `Authorization: Bearer <token>`

---

## 4. Testing

### Backend (Postman)

1. **Health check**
   - `GET http://localhost:5000/api` → `{ "ok": true, "message": "Slot Booking API" }`

2. **Register**
   - Method: **POST**, URL: `http://localhost:5000/api/auth/register`
   - Headers: `Content-Type: application/json`
   - Body (raw JSON): `{ "name": "Test User", "email": "test@example.com", "password": "test123" }`
   - Save the `token` from the response for later requests.

3. **Login (get admin token)**
   - Method: **POST**, URL: `http://localhost:5000/api/auth/login`
   - Body: `{ "email": "admin@example.com", "password": "admin123" }`
   - Copy `token`; in Postman, set **Authorization** → Type **Bearer Token** → paste token (or add header `Authorization: Bearer <token>` to all protected requests).

4. **Services**
   - `GET http://localhost:5000/api/services` (no auth) — list all; use an `_id` for POST slots.
   - `POST http://localhost:5000/api/services` (auth, admin): Body `{ "name": "New Service", "description": "Optional" }`
   - `PUT http://localhost:5000/api/services/:id` (auth, admin): Body `{ "name": "Updated Name", "description": "..." }`
   - `DELETE http://localhost:5000/api/services/:id` (auth, admin)

5. **Slots**
   - `GET http://localhost:5000/api/slots` (no auth) — list all; note `_id` and `service` for creating bookings.
   - `POST http://localhost:5000/api/slots` (auth, admin): Body `{ "service": "<serviceId>", "startTime": "2025-02-04T09:00:00.000Z", "endTime": "2025-02-04T09:30:00.000Z" }`
   - `DELETE http://localhost:5000/api/slots/:id` (auth, admin)

6. **Bookings**
   - `GET http://localhost:5000/api/bookings` (auth) — admin: all, client: own.
   - `POST http://localhost:5000/api/bookings` (auth): Body `{ "slotId": "<slotId>", "serviceId": "<serviceId>" }`
   - `DELETE http://localhost:5000/api/bookings/:id` (auth) — cancel booking (own or admin).

**Sample dummy data:** After `npm run seed`, use `GET /api/services` and `GET /api/slots` to get IDs. Create a booking with a slot’s `_id` and its `service._id`.

### Frontend (Browser)

1. Open **http://localhost:3000**.
2. **Register** a new user or use seeded: `admin@example.com` / `admin123` or `client@example.com` / `user123`.
3. **Login** → redirects to Dashboard. Cards show Services, Slots, Bookings counts; quick links go to each page.
4. **Admin:** Services → Add Service + Delete; Slots → Add Slot (service + start/end) + Delete; Bookings → view all, Cancel any booking.
5. **Client:** Services / Slots → view only (no add/delete); Bookings → select service + slot, Book Slot; view your bookings; Cancel only your own.
6. **Protected routes:** Logout, then open `/dashboard` → redirects to Login. After login, redirects back to the page you tried to open.
7. **Invalid token:** Application → Local Storage → delete `token` and refresh → 401 interceptor redirects to Login.

---

## 5. Deployment

### Backend

- Set `MONGO_URI` to your production MongoDB (e.g. Atlas).
- Set a strong `JWT_SECRET`.
- Set `PORT` if needed (e.g. 5000 or env from host).
- Run: `npm start` (or use a process manager like PM2).

### Frontend

- Set `REACT_APP_API_URL` to your backend API URL (e.g. `https://api.yourdomain.com/api`).
- Build: `npm run build`.
- Serve the `build` folder with Nginx, Vercel, Netlify, etc.

### Scripts Summary

**Backend (`slot-booking-backend/package.json`):**

- `npm start` — production
- `npm run dev` — development (nodemon)
- `npm run seed` — seed users, services, slots

**Frontend (`slot-booking-frontend/package.json`):**

- `npm start` — dev server
- `npm run build` — production build

---

## 6. Features

- **Auth:** Register, Login, JWT in localStorage; protected routes; 401 → logout and redirect.
- **Admin:** Create services and slots; view all bookings; “Admin” badge in navbar.
- **Client:** View services/slots; create bookings; view own bookings only.
- **Validation:** Backend checks required fields, duplicates (e.g. same slot booked), and role (admin for POST services/slots).
- **UI:** Loading states, error messages, responsive layout; inline styles via `src/styles/theme.js` (Tailwind is available but not required).

---

## 7. UI and Tailwind

The frontend uses **inline styles** with a shared theme in `src/styles/theme.js`. Tailwind CSS is installed (`tailwind.config.js`, `postcss.config.js`); you can add `@tailwind` directives in `src/index.css` if you want to use utility classes alongside inline styles.
