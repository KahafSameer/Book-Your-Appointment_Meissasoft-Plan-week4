# Slot Booking System – Frontend

React frontend for the Slot Booking System. **No Tailwind or CSS frameworks.** All UI is built with **React inline styles** (`style={{ ... }}`).

## Tech Stack

- **React** 18+
- **React Router** v6
- **Axios** for API calls
- **Inline styles only** (no external CSS files for components; `index.css` is minimal base for `body`/`code` only)

## Folder Structure

```
src/
├── api/
│   └── axios.js          # API client + JWT + 401 interceptor
├── components/
│   ├── Navbar.jsx        # Top nav: Dashboard, Services, Slots, Bookings, Logout
│   ├── ProtectedRoute.jsx # Redirects unauthenticated users to /login
│   ├── Button.jsx        # Reusable button (hover/active states)
│   ├── Input.jsx         # Reusable input/select (focus state)
│   ├── Card.jsx          # Reusable card (optional hover)
│   ├── Modal.jsx         # Reusable modal overlay
│   └── Toast.jsx         # Simple toast notification
├── context/
│   └── AuthContext.jsx   # Auth state (user, login, logout, isAdmin)
├── pages/
│   ├── login.jsx         # Login form
│   ├── Register.jsx      # Register form
│   ├── Dashboard.jsx    # Welcome + quick stats + quick links
│   ├── Services.jsx     # List services; admin: add service
│   ├── Slots.jsx        # List slots; admin: add slot
│   └── Bookings.jsx     # List bookings; client: book slot
├── styles/
│   └── theme.js         # Shared colors, spacing, fonts for inline styles
├── App.jsx
├── index.js
└── index.css            # Minimal (body font only)
```

## Setup

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Environment (optional)**

   Create `.env` if the API is not at `http://localhost:5000`:

   ```env
   REACT_APP_API_URL=http://localhost:5000/api
   ```

## Run

- **Development:** `npm start` — app at [http://localhost:3000](http://localhost:3000)
- **Production build:** `npm run build` — output in `build/`

Ensure the backend is running (e.g. `npm run dev` in `slot-booking-backend`) so login and data loads work. If you see **"API not found"** or 404, see **BACKEND-NOT-FOUND.md**.

## Admin Login (Admin panel login kaise karein)

Admin se login karne ke liye **pehle backend par admin user create karna zaroori hai**. Seed script se ye user banta hai.

1. **Backend folder** mein jao: `cd slot-booking-backend`
2. **`.env`** banao (agar nahi hai): `MONGO_URI`, `JWT_SECRET`, `PORT` set karo.
3. **Seed chalao** (admin user banega): `npm run seed`
4. **Backend start karo:** `npm run dev`
5. **Frontend start karo:** `cd slot-booking-frontend` → `npm start`
6. Browser mein **http://localhost:3000** → **Login** page par:
   - **Email:** `admin@example.com`
   - **Password:** `admin123`
7. Login ke baad navbar mein **"Admin"** badge dikhega; Services/Slots par add forms aur Bookings par saari bookings dikhengi.

Agar login nahi ho raha to **ADMIN-LOGIN-GUIDE.md** dekho — step-by-step troubleshooting (MongoDB, seed, backend run, errors).

## Features

- **Auth:** Login, Register, JWT in localStorage, protected routes, 401 → redirect to login
- **Admin:** Full CRUD on services/slots; view all bookings; “Admin” badge in navbar
- **Client:** View services/slots; book slots; view own bookings
- **UI:** Inline styles only; reusable Button, Input, Card, Modal, Toast; loading states; error messages; optional toasts on success
- **Responsive:** Flexbox and percentage widths; layout adapts to screen size

## Styling

All component styling uses **inline styles** via the `style` prop. Shared values (colors, spacing, fonts, shadows) live in `src/styles/theme.js`. Buttons and inputs use `onMouseEnter` / `onMouseLeave` (and optional `onMouseDown` / `onMouseUp`) for hover/active effects. No Tailwind or other CSS framework is used.
