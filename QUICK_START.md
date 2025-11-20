# Water Wise - Quick Start Guide

## 🚀 Getting Started

This is a complete full-stack Water Conservation Tips Portal with:
- **Frontend**: React + Vite
- **Backend**: Node.js + Express
- **Database**: Firebase (Auth + Firestore)
- **AI**: OpenAI GPT-3.5 integration

## 📦 Project Structure

```
water-wise/
├── frontend/          # React web app
├── backend/           # Express API server
├── README.md          # Full documentation
├── firestore.rules    # Firestore security rules
└── firebase.json      # Firebase config
```

## ⚡ Quick Setup (5 minutes)

### Step 1: Clone & Install

**Frontend:**
```bash
cd frontend
npm install
```

**Backend:**
```bash
cd backend
npm install
```

### Step 2: Create Firebase Project

1. Go to https://console.firebase.google.com
2. Create new project "water-wise"
3. Enable **Authentication** (Email/Password + Google)
4. Create **Firestore Database** (Start in test mode)

### Step 3: Configure Environment

**frontend/.env**
```env
VITE_FIREBASE_API_KEY=AIzaSyD...
VITE_FIREBASE_AUTH_DOMAIN=water-wise-xxx.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=water-wise-xxx
VITE_FIREBASE_STORAGE_BUCKET=water-wise-xxx.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abcdef...
VITE_BACKEND_URL=http://localhost:3001
```

Get these values from: Firebase Console → Project Settings → Your apps → Web app

**backend/.env** (Optional - for AI reminders)
```env
FIREBASE_PROJECT_ID=water-wise-xxx
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-xxx@water-wise-xxx.iam.gserviceaccount.com
OPENAI_API_KEY=sk-...
PORT=3001
```

Get Firebase Admin credentials: Firebase Console → Project Settings → Service Accounts → Generate New Private Key

### Step 4: Start Development Servers

**Terminal 1 - Frontend:**
```bash
cd frontend
npm run dev
```
→ Opens http://localhost:3000

**Terminal 2 - Backend (optional):**
```bash
cd backend
npm run dev
```
→ Server at http://localhost:3001

### Step 5: Initialize Firebase Data

Add sample data to Firestore:

**Collection: tips**
```json
{
  "title": "Take Shorter Showers",
  "content": "Reduce shower time to 5 minutes to save up to 12.5 gallons per day",
  "category": "Bathroom",
  "createdAt": "timestamp"
}
```

**Collection: quizQuestions**
```json
{
  "question": "How much water does a leaky faucet waste per year?",
  "options": ["3,000 gallons", "8,000 gallons", "15,000 gallons", "20,000 gallons"],
  "correctAnswer": "8,000 gallons",
  "createdAt": "timestamp"
}
```

## 🎯 Core Features

| Feature | Status | Location |
|---------|--------|----------|
| Email/Password Login | ✅ | `frontend/src/pages/Login.jsx` |
| Google Sign-In | ✅ | `frontend/src/pages/Login.jsx` |
| Dashboard | ✅ | `frontend/src/pages/Dashboard.jsx` |
| Daily Tip | ✅ | `frontend/src/components/TipOfDay.jsx` |
| Quiz | ✅ | `frontend/src/components/QuizForm.jsx` |
| Pledge & PDF | ✅ | `frontend/src/components/PledgeForm.jsx` |
| Admin Panel | ✅ | `frontend/src/pages/Admin.jsx` |
| AI Reminders | ✅ | `backend/functions/generateReminder.js` |

## 🔐 Make Someone Admin

In Firebase Console → Firestore → users collection → Click a user → Update `isAdmin: true`

## 📝 Sample Quiz Questions

1. **How much water does the average American use daily?**
   - Answer: 80 gallons

2. **What's the most effective way to save water at home?**
   - Answer: All of the above

3. **How much can fixing a leaky toilet save annually?**
   - Answer: 30,000 gallons

4. **What's the best temperature for washing clothes?**
   - Answer: Cold water

5. **How long should a shower ideally last?**
   - Answer: 5 minutes

## 🤖 AI Reminders (Optional)

Backend generates personalized reminders based on:
- User's quiz score
- Bookmarked tips
- Conservation interests

Test endpoint:
```bash
curl -X POST http://localhost:3001/api/reminder/user_id
```

## 📱 User Flow

1. **Sign Up** → Email or Google auth
2. **View Dashboard** → See daily tip, pledge status
3. **Take Quiz** → Answer questions, get score & feedback
4. **Make Pledge** → Receive PDF certificate
5. **Bookmark Tips** → Save favorite conservation tips
6. **Admin** (if admin) → Manage tips, quiz, pledges

## 🛠️ Tech Stack

| Layer | Tech |
|-------|------|
| Frontend | React 18 + Vite |
| Backend | Node.js + Express |
| Database | Firebase Firestore |
| Auth | Firebase Auth |
| Styling | CSS3 |
| PDF | jsPDF |
| AI | OpenAI GPT-3.5 |

## 📚 Full Documentation

See detailed docs in:
- `README.md` - Complete project guide
- `frontend/README.md` - Frontend details
- `backend/README.md` - Backend API reference

## 🚢 Deployment

**Frontend:**
- Vercel: `vercel`
- Netlify: Deploy `dist/` folder
- Firebase Hosting: `firebase deploy`

**Backend:**
- Heroku: `git push heroku main`
- Cloud Run: Push to GCP
- Railway: Connect GitHub repo

## 🆘 Troubleshooting

| Problem | Solution |
|---------|----------|
| "Cannot find module 'firebase'" | Run `npm install` in frontend |
| Login not working | Check .env values in Firebase Console |
| Firestore permission denied | Update security rules in `firestore.rules` |
| PDF not downloading | Check browser console errors |
| Backend errors | Check .env is set and Firebase Admin SDK initialized |

## 📞 Support

- Firebase Docs: https://firebase.google.com/docs
- React Docs: https://react.dev
- Vite Docs: https://vitejs.dev
- OpenAI Docs: https://platform.openai.com/docs

## ✅ SDG 6 Impact

This project promotes **SDG 6 – Clean Water and Sanitation** by:
- Educating users on water conservation practices
- Gamifying conservation with quizzes and pledges
- Providing personalized recommendations
- Building community awareness

---

**Ready to conserve water? Start with `npm run dev` in the frontend folder!** 🌊
