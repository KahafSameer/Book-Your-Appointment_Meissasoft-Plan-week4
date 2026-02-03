# "API not found" – Backend 404 Fix

Agar aapko ye error dikh raha hai:

**"API not found. Ensure backend is running and REACT_APP_API_URL is http://localhost:5000/api"**

to frontend **backend tak pahunch nahi pa raha** — ya to backend chal nahi raha, ya URL galat hai.

---

## Step 1: Backend start karein

1. **Naya terminal** open karein (frontend wala band mat karein).
2. Backend folder mein jayein:
   ```bash
   cd slot-booking-backend
   ```
   (Ya: `cd "c:\Users\Kahaf\Music\meissasoft1\Booking system\Booking-system-app\slot-booking-backend"`)
3. Backend start karein:
   ```bash
   npm run dev
   ```
4. Terminal mein ye dikhna chahiye:
   ```
   MongoDB Connected
   Server running on port 5000
   ```
   Agar MongoDB error aaye to pehle MongoDB start karein ya `.env` mein `MONGO_URI` sahi set karein.

---

## Step 2: Browser se check karein

Browser mein ye URL open karein:

**http://localhost:5000/api**

- Agar aapko `{"ok":true,"message":"Slot Booking API"}` jaisa JSON dikhe → **backend chal raha hai.**  
  Phir frontend refresh karein (F5); error hat jana chahiye.
- Agar "This site can’t be reached" ya "Connection refused" → backend **chal nahi raha.**  
  Step 1 dubara karein, aur terminal mein koi error to nahi.
- Agar koi aur site open ho → **galat port.** Backend jis port par chal raha hai (e.g. 5000), wahi use karein.

---

## Step 3: Frontend .env (agar use kar rahe ho)

Agar `slot-booking-frontend` mein `.env` file hai to andar ye hona chahiye:

```env
REACT_APP_API_URL=http://localhost:5000/api
```

**Galat:** `http://localhost:5000` (bina `/api` ke) — isse 404 a sakta hai.  
**.env change karne ke baad frontend dubara start karein:** terminal mein `Ctrl+C`, phir `npm start`.

---

## Summary

| Problem              | Solution                                      |
|----------------------|-----------------------------------------------|
| Backend chal nahi raha | Naya terminal → `cd slot-booking-backend` → `npm run dev` |
| MongoDB error        | MongoDB start karein, ya `.env` mein sahi `MONGO_URI` |
| .env galat URL       | `REACT_APP_API_URL=http://localhost:5000/api` set karein |
| Port 5000 busy       | Backend jis port par chal raha hai, `.env` mein wahi use karein |

Backend chalne ke baad **http://localhost:5000/api** open karke check karein; phir frontend refresh karein.
