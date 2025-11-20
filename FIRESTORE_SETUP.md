# Firestore Configuration Guide

## Step 1: Create Firebase Project

1. Go to **https://console.firebase.google.com**
2. Click **"Add project"**
3. Name it: `water-wise`
4. Click through the setup (disable Google Analytics if you prefer)
5. Wait for project creation to complete

## Step 2: Enable Firestore Database

1. In Firebase Console, go to **Build** → **Firestore Database**
2. Click **"Create database"**
3. Choose location: Select closest to your region
4. Start in **Test mode** (for development)
   - ⚠️ Before production, update security rules in `firestore.rules`
5. Click **"Enable"**

## Step 3: Enable Authentication

1. Go to **Build** → **Authentication**
2. Click **"Get started"**
3. Enable **Email/Password**:
   - Click the "Email/Password" provider
   - Toggle **Enable**
   - Click **Save**
4. Enable **Google Sign-In**:
   - Click the "Google" provider
   - Add your **Support email** (required)
   - Click **Save**

## Step 4: Get Firebase Config

1. Go to **Project Settings** (gear icon) → **Project settings**
2. Scroll to **"Your apps"** section
3. Click the **Web app** (if not created, click **"</>"**)
4. Copy the config object:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyD...",
  authDomain: "water-wise-xxx.firebaseapp.com",
  projectId: "water-wise-xxx",
  storageBucket: "water-wise-xxx.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef..."
};
```

5. Create `frontend/.env` and add:

```env
VITE_FIREBASE_API_KEY=AIzaSyD...
VITE_FIREBASE_AUTH_DOMAIN=water-wise-xxx.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=water-wise-xxx
VITE_FIREBASE_STORAGE_BUCKET=water-wise-xxx.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abcdef...
VITE_BACKEND_URL=http://localhost:3001
```

## Step 5: Create Firestore Collections

In **Firestore Database**, create these collections with sample data:

### Collection 1: `tips`

Click **"Start collection"** → Name it `tips` → Add document:

**Document ID:** Auto-generated

**Fields:**
```json
{
  "title": "Take Shorter Showers",
  "content": "Reduce shower time to 5 minutes to save up to 12.5 gallons per day",
  "category": "Bathroom",
  "createdAt": "timestamp (current time)"
}
```

**Add more tips:**
```json
{
  "title": "Fix Leaking Toilets",
  "content": "A single leaking toilet can waste up to 200 gallons daily. Fix leaks promptly.",
  "category": "Bathroom",
  "createdAt": "timestamp"
}
```

```json
{
  "title": "Run Full Loads Only",
  "content": "Always run dishwasher and washing machine with full loads to save water and energy.",
  "category": "Laundry",
  "createdAt": "timestamp"
}
```

```json
{
  "title": "Install Water-Efficient Fixtures",
  "content": "Replace old fixtures with low-flow showerheads and faucet aerators.",
  "category": "General",
  "createdAt": "timestamp"
}
```

```json
{
  "title": "Water Your Garden Wisely",
  "content": "Water plants early morning or evening to reduce evaporation. Use drip irrigation.",
  "category": "Garden",
  "createdAt": "timestamp"
}
```

### Collection 2: `quizQuestions`

Create collection → Name it `quizQuestions` → Add document:

**Question 1:**
```json
{
  "question": "How much water does the average American use daily?",
  "options": ["50 gallons", "80 gallons", "120 gallons", "150 gallons"],
  "correctAnswer": "80 gallons",
  "createdAt": "timestamp"
}
```

**Question 2:**
```json
{
  "question": "What's the most effective way to save water at home?",
  "options": ["Shorter showers", "Fix leaks", "New appliances", "All of the above"],
  "correctAnswer": "All of the above",
  "createdAt": "timestamp"
}
```

**Question 3:**
```json
{
  "question": "How much water can fixing a leaky toilet save annually?",
  "options": ["5,000 gallons", "15,000 gallons", "30,000 gallons", "50,000 gallons"],
  "correctAnswer": "30,000 gallons",
  "createdAt": "timestamp"
}
```

**Question 4:**
```json
{
  "question": "What is the ideal shower duration to save water?",
  "options": ["10 minutes", "7 minutes", "5 minutes", "3 minutes"],
  "correctAnswer": "5 minutes",
  "createdAt": "timestamp"
}
```

**Question 5:**
```json
{
  "question": "Which uses more water: dishwasher or hand washing?",
  "options": ["Dishwasher", "Hand washing", "They use same", "Depends on dishes"],
  "correctAnswer": "Hand washing",
  "createdAt": "timestamp"
}
```

**Question 6:**
```json
{
  "question": "What percentage of household water is used in bathrooms?",
  "options": ["20%", "35%", "50%", "75%"],
  "correctAnswer": "50%",
  "createdAt": "timestamp"
}
```

**Question 7:**
```json
{
  "question": "How much water does a leaky faucet waste annually?",
  "options": ["3,000 gallons", "8,000 gallons", "15,000 gallons", "25,000 gallons"],
  "correctAnswer": "8,000 gallons",
  "createdAt": "timestamp"
}
```

**Question 8:**
```json
{
  "question": "Best time to water outdoor plants?",
  "options": ["Noon", "Afternoon", "Morning", "Evening"],
  "correctAnswer": "Morning",
  "createdAt": "timestamp"
}
```

**Question 9:**
```json
{
  "question": "What is the average person's water footprint annually?",
  "options": ["50,000 liters", "100,000 liters", "200,000 liters", "350,000 liters"],
  "correctAnswer": "350,000 liters",
  "createdAt": "timestamp"
}
```

**Question 10:**
```json
{
  "question": "How much water is lost through lawn irrigation waste?",
  "options": ["10%", "25%", "40%", "60%"],
  "correctAnswer": "50%",
  "createdAt": "timestamp"
}
```

## Step 6: Create Admin User (Optional)

1. Go to **Authentication** → **Users** tab
2. Create a test account (email + password)
3. Go to **Firestore** → `users` collection
4. Find the user document (should be auto-created on signup)
5. Add field: `isAdmin` = `true`

## Step 7: Set Up Backend Firebase Admin (Optional - for AI reminders)

1. Go to **Project Settings** → **Service Accounts**
2. Click **"Generate New Private Key"**
3. A JSON file will download
4. Open it and copy:
   - `project_id`
   - `private_key`
   - `client_email`

5. Create `backend/.env`:

```env
FIREBASE_PROJECT_ID=water-wise-xxx
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nMIIEvQIBA...\n-----END PRIVATE KEY-----\n"
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-abc@water-wise-xxx.iam.gserviceaccount.com
OPENAI_API_KEY=sk-... (optional)
PORT=3001
```

⚠️ **Important:** 
- Keep `FIREBASE_PRIVATE_KEY` secret, never commit to Git
- Replace `\n` with actual newlines if needed
- Add to `.gitignore`

## Step 8: Update Security Rules (Production)

In Firestore → **Rules** tab, replace content with:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can only read/write their own documents
    match /users/{userId} {
      allow read, write: if request.auth.uid == userId;
    }

    // Bookmarks are user-specific
    match /users/{userId}/bookmarks/{document=**} {
      allow read, write: if request.auth.uid == userId;
    }

    // Tips - public read, admin write
    match /tips/{document=**} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.isAdmin == true;
    }

    // Quiz questions - public read, admin write
    match /quizQuestions/{document=**} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.isAdmin == true;
    }

    // Quiz scores - user specific
    match /quizScores/{userId} {
      allow read, write: if request.auth.uid == userId;
    }

    // Pledges - user owns, admin can view all
    match /pledges/{document=**} {
      allow read: if request.auth.uid == document || 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.isAdmin == true;
      allow write: if request.auth.uid == document;
    }
  }
}
```

Click **"Publish"**

## Step 9: Test Connection

1. Start frontend: `cd frontend && npm run dev`
2. Go to **http://localhost:3000**
3. Sign up with email
4. Check **Firestore** → `users` collection
5. New user should appear automatically

## Collection Structure Reference

```
Firestore
├── tips (public)
│   └── {tipId}
│       ├── title: string
│       ├── content: string
│       ├── category: string
│       └── createdAt: timestamp
│
├── quizQuestions (public)
│   └── {questionId}
│       ├── question: string
│       ├── options: array
│       ├── correctAnswer: string
│       └── createdAt: timestamp
│
├── users (user-specific)
│   └── {userId}
│       ├── email: string
│       ├── name: string
│       ├── points: number
│       ├── badges: array
│       ├── isAdmin: boolean
│       └── bookmarks (subcollection)
│           └── {bookmarkId}
│               ├── tipId: string
│               ├── title: string
│               └── addedAt: timestamp
│
├── quizScores (user-specific)
│   └── {userId}
│       ├── score: number
│       ├── correct: number
│       ├── total: number
│       └── submittedAt: timestamp
│
└── pledges (user-specific)
    └── {userId}
        ├── userId: string
        ├── email: string
        ├── name: string
        ├── waterReductionGoal: string
        ├── pledgedAt: timestamp
        └── status: string
```

## Troubleshooting

| Issue | Solution |
|-------|----------|
| "Permission denied" error | Update security rules or check user auth |
| Data not appearing | Verify collection/document names match exactly |
| Auth not working | Check `.env` values match Firebase config |
| Backend can't connect | Verify Firebase Admin credentials in `backend/.env` |

## Next Steps

1. ✅ Configure Firestore as above
2. ✅ Update `.env` files in frontend and backend
3. ✅ Start frontend: `npm run dev` (port 3000)
4. ✅ Start backend: `npm run dev` (port 3001)
5. ✅ Visit http://localhost:3000 and sign up

---

**All set!** Your Firestore database is now ready for Water Wise. 🌊
