# Water Wise - Water Conservation Tips Portal

A full-stack web application promoting water conservation awareness and practices. Built with React, Firebase, and Node.js/Express backend for AI-powered reminders.

**SDG 6 – Clean Water and Sanitation**

## Features

### Core Features
- ✅ **User Authentication**: Email/Password and Google Sign-In via Firebase Auth
- ✅ **Dashboard**: Main hub showing daily tips, quiz scores, pledge status, and user profile
- ✅ **Water Conservation Quiz**: 8-10 questions with dynamic scoring and feedback
- ✅ **Water Saver Pledge**: Simple pledge form with downloadable PDF certificate
- ✅ **Tip-of-the-Day**: Random daily water-saving tips with bookmarking
- ✅ **User Profile**: Track points, badges, and conservation stats
- ✅ **Admin Panel**: Manage tips, quiz questions, and view all user pledges

### Advanced Features
- 🤖 **AI-Generated Reminders**: Personalized daily reminders based on user activity (OpenAI integration)
- 📊 **Firestore Backend**: Real-time data storage and retrieval
- 🔐 **Role-Based Access**: Admin-only panel for content management
- 📝 **Certificate Generation**: PDF certificates for pledges

## Tech Stack

### Frontend
- **React 18** - UI framework
- **Vite** - Fast build tool
- **Firebase SDK** - Authentication & Firestore database
- **jsPDF** - PDF certificate generation
- **CSS3** - Styling

### Backend
- **Node.js + Express** - REST API server
- **Firebase Admin SDK** - Backend database access
- **OpenAI API** - AI-generated reminders (optional)

## Project Structure

```
water-wise/
├── frontend/                 # React app
│   ├── src/
│   │   ├── pages/           # Login, Dashboard, Admin
│   │   ├── components/      # Reusable components
│   │   ├── firebase.js      # Firebase config
│   │   ├── App.jsx          # Main app
│   │   ├── main.jsx         # Entry point
│   │   └── styles.css       # Global styles
│   ├── index.html
│   ├── vite.config.js
│   ├── package.json
│   └── .env.example
├── backend/                  # Express API
│   ├── functions/           # Cloud functions
│   │   └── generateReminder.js
│   ├── server.js            # Main server
│   ├── package.json
│   └── .env.example
└── README.md
```

## Setup Instructions

### Prerequisites
- Node.js 16+ and npm/yarn
- Firebase project with Firestore and Authentication enabled
- OpenAI API key (optional, for AI reminders)

### 1. Frontend Setup

```bash
cd frontend
npm install
```

Create `.env` file from `.env.example`:
```
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_BACKEND_URL=http://localhost:3001
```

Run development server:
```bash
npm run dev
```

The app will be available at `http://localhost:3000`.

**Build for production:**
```bash
npm run build
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create `.env` file from `.env.example`:
```
FIREBASE_PROJECT_ID=your_project_id
FIREBASE_PRIVATE_KEY=your_private_key_from_service_account_json
FIREBASE_CLIENT_EMAIL=your_client_email
OPENAI_API_KEY=your_openai_key (optional)
PORT=3001
```

Run development server:
```bash
npm run dev
```

The API will be available at `http://localhost:3001`.

## Firebase Setup

1. Create a new Firebase project at https://console.firebase.google.com
2. Enable Authentication (Email/Password & Google Sign-In)
3. Create Firestore database in test mode initially
4. Create the following collections with sample data:

#### Collections Structure

**users** (Auto-created on signup)
```json
{
  "uid": "user_id",
  "email": "user@example.com",
  "name": "User Name",
  "createdAt": "timestamp",
  "points": 0,
  "badges": [],
  "isAdmin": false
}
```

**tips**
```json
{
  "title": "Take Shorter Showers",
  "content": "Reduce shower time to 5 minutes to save up to 12.5 gallons per day",
  "category": "Bathroom",
  "createdAt": "timestamp"
}
```

**quizQuestions**
```json
{
  "question": "How much water does a leaky faucet waste per year?",
  "options": ["3,000 gallons", "8,000 gallons", "15,000 gallons", "20,000 gallons"],
  "correctAnswer": "8,000 gallons",
  "createdAt": "timestamp"
}
```

**quizScores**
```json
{
  "score": 85,
  "correct": 8,
  "total": 10,
  "submittedAt": "timestamp"
}
```

**pledges**
```json
{
  "userId": "user_id",
  "email": "user@example.com",
  "name": "User Name",
  "waterReductionGoal": "Reduce shower time by 5 minutes",
  "pledgedAt": "timestamp",
  "status": "active"
}
```

## Features Explained

### 1. User Authentication
- Login with email and password
- Google Sign-In integration
- User profile stored in Firestore

### 2. Dashboard
Shows personalized water conservation data:
- Random daily tip with bookmarking
- AI-generated reminder placeholder
- Last quiz score
- Pledge status
- User profile with points and badges

### 3. Quiz System
- 8-10 water conservation questions
- Multiple choice answers
- Real-time scoring and percentage calculation
- Personalized feedback based on score
- Score stored in Firestore

### 4. Pledge & Certificate
- Simple form to pledge water conservation commitment
- Automatic PDF certificate generation
- Certificate download on pledge completion
- Pledge stored in Firestore

### 5. Tips Management
- Random daily tip selection
- Bookmark tips for later
- Admin can add/delete tips by category

### 6. Admin Panel
**Restricted to admin users only:**
- Add/Edit/Delete water conservation tips
- Add/Edit/Delete quiz questions
- View all user pledges with details

### 7. AI Reminders (Optional)
**Backend feature:**
- Fetches user quiz score and bookmarks
- Generates personalized reminders using OpenAI GPT-3.5
- Endpoint: `POST /api/reminder/:userId`
- Fallback message if API unavailable

## Sample Quiz Questions

1. How much water does the average American use daily?
   - Options: 50, 80, 100, 150 gallons
   - Correct: 80 gallons

2. What's the most effective way to save water at home?
   - Options: Shorter showers, Fixing leaks, New appliances, All of above
   - Correct: All of above

3. How much can fixing a leaky toilet save annually?
   - Options: 500, 1000, 30,000, 50,000 gallons
   - Correct: 30,000 gallons

## API Endpoints (Backend)

### Health Check
```
GET /health
```

### Generate Reminder
```
POST /api/reminder/:userId
```
Returns personalized AI reminder for user

### Get All Reminders
```
GET /api/reminders
```
Returns reminders for all users

## Deployment

### Frontend (Vercel/Netlify)
```bash
cd frontend
npm run build
# Deploy dist/ folder
```

### Backend (Heroku/Cloud Run)
```bash
cd backend
# Set environment variables
npm start
```

## Environment Variables

### Frontend (.env)
- `VITE_FIREBASE_API_KEY`
- `VITE_FIREBASE_AUTH_DOMAIN`
- `VITE_FIREBASE_PROJECT_ID`
- `VITE_FIREBASE_STORAGE_BUCKET`
- `VITE_FIREBASE_MESSAGING_SENDER_ID`
- `VITE_FIREBASE_APP_ID`
- `VITE_BACKEND_URL`

### Backend (.env)
- `FIREBASE_PROJECT_ID`
- `FIREBASE_PRIVATE_KEY`
- `FIREBASE_CLIENT_EMAIL`
- `OPENAI_API_KEY` (optional)
- `PORT`

## Getting Firebase Credentials

1. Go to Firebase Console → Project Settings → Service Accounts
2. Generate new private key (JSON)
3. Copy values to backend `.env`:
   - `FIREBASE_PROJECT_ID`
   - `FIREBASE_PRIVATE_KEY` (escape newlines with `\n`)
   - `FIREBASE_CLIENT_EMAIL`

## Getting OpenAI API Key

1. Sign up at https://platform.openai.com
2. Create API key at https://platform.openai.com/account/api-keys
3. Set `OPENAI_API_KEY` in backend `.env`

## Future Enhancements

- [ ] Gamification: Points & leaderboard
- [ ] Social sharing of pledges
- [ ] Push notifications for daily reminders
- [ ] Mobile app version
- [ ] Water usage tracking integration
- [ ] Community challenges
- [ ] Multi-language support
- [ ] Offline mode with Service Workers

## Contributing

Pull requests welcome! Please follow existing code style.

## License

MIT

---

**SDG 6 – Clean Water and Sanitation**: Ensure availability and sustainable management of water and sanitation for all.
