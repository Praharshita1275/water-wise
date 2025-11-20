# Water Wise - Quick Start Guide

## 🚀 Getting Started

### Prerequisites
- Node.js (v16+) installed
- npm or yarn package manager
- Firebase project already set up with credentials in `.env` files

### Step 1: Install Dependencies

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

### Step 2: Start the Servers

**Terminal 1 - Frontend Dev Server:**
```bash
cd frontend
npm run dev
```
Frontend will be available at: `http://localhost:5173`

**Terminal 2 - Backend API Server:**
```bash
cd backend
npm run dev
```
Backend will be available at: `http://localhost:3001`

### Step 3: Test the Application

1. **Open Frontend**: Navigate to `http://localhost:5173` in your browser
2. **Create Account**: Sign up with email/password or Google Sign-In
3. **Verify Initialization**: Dashboard should show:
   - ✅ Daily water conservation tip
   - ✅ AI Reminder (from backend)
   - ✅ Quiz with 10 questions
   - ✅ Pledge form
4. **Test Features**:
   - 📋 Take the quiz → see score and feedback
   - ✋ Make a pledge → download PDF certificate
   - 💡 Refresh AI reminder → get new message
   - ⭐ Bookmark tips → saved in profile

### Step 4: Admin Panel (Optional)

1. Go to Firebase Console → Firestore → users collection
2. Find your user document
3. Add field: `isAdmin: true`
4. Refresh the app → **Admin Panel** button appears in navigation
5. In Admin Panel, you can:
   - ➕ Add/delete water conservation tips
   - ❓ Add/delete quiz questions
   - 📊 View all user pledges

## 🔍 Troubleshooting

### "Failed to load tip" / "Failed to load quiz questions"
- **Cause**: Firestore collections empty
- **Fix**: Sign up to trigger auto-initialization
- **Wait**: Initialization happens in background on first login

### Backend not responding
- **Check**: Is backend running on terminal 2? (`npm run dev` in backend folder)
- **Check**: Backend console should show "Server running on port 3001"
- **Fix**: Restart backend server

### Firebase auth errors
- **Check**: Is `.env` file in frontend folder with correct Firebase credentials?
- **Check**: Is Firebase project active and Auth enabled?

### "Cannot find module" errors
- **Fix**: Run `npm install` in the folder where error occurred
- **Fix**: Delete `node_modules` folder and `package-lock.json`, then `npm install` again

## 📁 Project Structure

```
water-wise/
├── frontend/                 # React + Vite app
│   ├── src/
│   │   ├── App.jsx          # Main app with auth gating
│   │   ├── firebase.js      # Firebase config
│   │   ├── styles.css       # Global styles
│   │   ├── pages/
│   │   │   ├── Login.jsx    # Auth page
│   │   │   ├── Dashboard.jsx # Main user hub
│   │   │   └── Admin.jsx    # Admin panel
│   │   ├── components/
│   │   │   ├── TipOfDay.jsx       # Daily tip display
│   │   │   ├── QuizForm.jsx       # Quiz component
│   │   │   ├── PledgeForm.jsx     # Pledge form
│   │   │   ├── AIReminder.jsx     # AI reminder display
│   │   │   ├── TipManager.jsx     # Admin: manage tips
│   │   │   ├── QuizManager.jsx    # Admin: manage questions
│   │   │   └── ...
│   │   ├── services/
│   │   │   └── aiReminderService.js # Backend API calls
│   │   └── utils/
│   │       └── initializeFirestore.js # Auto-init collections
│   ├── .env                 # Firebase credentials
│   └── package.json
│
├── backend/                  # Node + Express API
│   ├── server.js            # Express app & endpoints
│   ├── functions/
│   │   └── generateReminder.js # AI reminder logic
│   ├── .env                 # Backend config
│   └── package.json
│
├── firestore.rules          # Firestore security rules
├── QUICKSTART.md            # This file
└── FIX_GUIDE.md             # Error troubleshooting guide
```

## 🎯 Key Features

1. **Authentication** ✅
   - Email/password signup & login
   - Google Sign-In integration
   - Firebase Auth session management

2. **Daily Tips** ✅
   - Random water conservation tips
   - Bookmark favorite tips
   - 5 sample tips auto-loaded

3. **Quiz** ✅
   - 10 questions with 4 options each
   - Auto-grading with score & feedback
   - Personalized performance tips

4. **Pledge + Certificate** ✅
   - Make water conservation pledge
   - Download PDF certificate
   - Status tracking

5. **AI Reminders** ✅
   - Personalized reminders from backend
   - Uses user quiz score & interests
   - Optional OpenAI integration

6. **Admin Panel** ✅
   - Add/delete tips
   - Manage quiz questions
   - View all pledges

7. **User Profile** ✅
   - Points tracking
   - Badges earned
   - Member since date

## 🔐 Security

- **Firestore Rules**: Restrict writes to authenticated users
- **Firebase Auth**: Secure credential storage
- **Environment Variables**: Sensitive data in `.env` files
- **Production Note**: Update `firestore.rules` for stricter security before deployment

## 📝 Notes

- Sample data (5 tips + 10 quiz questions) auto-creates on first login
- Backend runs on port 3001 (change in `backend/.env` if needed)
- Frontend dev server on port 5173 (Vite default)
- AI reminders need backend running; will fallback if backend unavailable
- All data persists in Firebase Firestore

## 🚢 Deployment

### Frontend (Vercel/Netlify)
```bash
npm run build
# Upload 'dist' folder to hosting service
```

### Backend (Render/Railway/Heroku)
```bash
# Push to git repository connected to hosting service
# Set environment variables in hosting dashboard
# Service should run `npm start` on port from `process.env.PORT`
```

## 🤝 Support

For errors:
1. Check browser console (F12) for JavaScript errors
2. Check backend console for API errors
3. Check Firebase Console → Firestore → Collections exist
4. Read `FIX_GUIDE.md` for detailed troubleshooting

---

**Happy Water Conserving! 🌊💧**
