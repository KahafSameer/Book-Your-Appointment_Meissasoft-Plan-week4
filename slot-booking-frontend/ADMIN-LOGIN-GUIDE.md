# Admin Login Guide – Slot Booking System

Admin panel mein login karne ke liye **pehle backend par admin user hona zaroori hai**. Agar aapne abhi tak **seed script nahi chalaya**, to `admin@example.com` database mein exist nahi karega — isliye login nahi hoga.

---

## Step 1: MongoDB chalayein

- **Local MongoDB:** Computer par MongoDB install ho aur run ho raha ho (default: `localhost:27017`).
- **Atlas:** Agar cloud use kar rahe ho to `.env` mein `MONGO_URI` sahi connection string ho.

---

## Step 2: Backend setup aur run

1. Backend folder mein jayein:
   ```bash
   cd slot-booking-backend
   ```

2. **`.env` file banao** (agar nahi hai) — `slot-booking-backend` folder ke andar:
   ```env
   MONGO_URI=mongodb://localhost:27017/slot-booking
   JWT_SECRET=your-secret-key-change-in-production
   PORT=5000
   ```
   `MONGO_URI` apne MongoDB connection ke hisaab se change karein.

3. Dependencies install karein (ek baar):
   ```bash
   npm install
   ```

4. **Seed script chalayein** — ye **admin user create karega**:
   ```bash
   npm run seed
   ```
   Output mein aisa kuch aana chahiye:
   ```
   MongoDB connected for seed.
   Users created: admin@example.com / admin123, client@example.com / user123
   Services created: Haircut, Massage, Consultation
   Slots created for today.
   Seed completed successfully.
   ```

5. Backend start karein:
   ```bash
   npm run dev
   ```
   Server **http://localhost:5000** par chalna chahiye.

---

## Step 3: Frontend run karein

1. Naya terminal open karein, frontend folder mein jayein:
   ```bash
   cd slot-booking-frontend
   ```

2. Dependencies install karein (ek baar):
   ```bash
   npm install
   ```

3. Frontend start karein:
   ```bash
   npm start
   ```
   Browser mein **http://localhost:3000** open ho jana chahiye.

---

## Step 4: Admin se login

1. Browser mein **http://localhost:3000** open karein.
2. Agar pehle se koi user login hai to **Logout** click karein.
3. **Login** page par jayein (ya direct `/login`).
4. Ye credentials daalein:
   - **Email:** `admin@example.com`
   - **Password:** `admin123`
5. **Login** button dabayein.

Login successful hone par:
- Aap **Dashboard** par redirect ho jayenge.
- Navbar mein **"Admin"** badge dikhega.
- **Services** par jaa kar naye service add kar sakte ho.
- **Slots** par jaa kar naye slot add kar sakte ho.
- **Bookings** par **sab users ki bookings** dikhengi.

---

## Agar login phir bhi nahi ho raha

| Problem | Solution |
|--------|----------|
| "User not found" / "Invalid credentials" | **Seed script chalayein:** `cd slot-booking-backend` → `npm run seed` |
| Login page par koi error nahi, bas redirect nahi | Browser Console (F12) aur Network tab check karein — API 401/500 to nahi de raha |
| "Network Error" / "Failed to fetch" | Backend chal raha hai confirm karein: `http://localhost:5000` — terminal mein "Server running on port 5000" dikhna chahiye |
| MongoDB connection error (seed/backend) | MongoDB start karein ya `.env` mein `MONGO_URI` sahi set karein |

---

## Seed se bane default users

| Role  | Email             | Password |
|-------|-------------------|----------|
| Admin | admin@example.com | admin123 |
| Client| client@example.com| user123  |

**Note:** Seed script database ko **clear** karke dubara data daalta hai. Agar apna data rakhna ho to seed na chalayein; us case mein **Register** se naya admin account mat banao (backend by default "user" role deta hai). Admin banana ho to database mein manually `role: "admin"` set karna hoga ya seed ke baad naye admin ke liye alag register API/flow use karein.
