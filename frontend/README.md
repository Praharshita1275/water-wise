# Water Wise - Frontend

React + Vite SPA for water conservation portal with Firebase authentication and Firestore backend.

## Features

- ✅ Firebase Email/Password and Google Sign-In
- ✅ Dashboard with daily tips and quiz
- ✅ Water conservation quiz with scoring
- ✅ Pledge form with PDF certificate generation
- ✅ Tip bookmarking system
- ✅ Admin panel for content management
- ✅ User profile with points and badges

## Installation

```bash
npm install
```

## Configuration

Create `.env` file with your Firebase config:

```env
VITE_FIREBASE_API_KEY=AIz...
VITE_FIREBASE_AUTH_DOMAIN=project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=project-id
VITE_FIREBASE_STORAGE_BUCKET=project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123...
VITE_FIREBASE_APP_ID=1:123:web:456...
VITE_BACKEND_URL=http://localhost:3001
```

Get these from Firebase Console → Project Settings → Your apps → Web app config.

## Running

**Development:**
```bash
npm run dev
```

App runs on `http://localhost:3000`

**Production Build:**
```bash
npm run build
npm run preview
```

## File Structure

```
src/
├── pages/
│   ├── Login.jsx          # Authentication page
│   ├── Dashboard.jsx      # Main user dashboard
│   └── Admin.jsx          # Admin panel
├── components/
│   ├── TipOfDay.jsx       # Random daily tip
│   ├── QuizForm.jsx       # Quiz component
│   ├── PledgeForm.jsx     # Pledge + certificate
│   ├── UserProfile.jsx    # User stats
│   ├── TipManager.jsx     # Admin: manage tips
│   ├── QuizManager.jsx    # Admin: manage quiz
│   └── PledgeViewer.jsx   # Admin: view pledges
├── firebase.js            # Firebase config & exports
├── App.jsx                # Main app wrapper
├── main.jsx               # Entry point
└── styles.css             # Global styles
```

## Components

### Login Page
- Email/password login and signup
- Google Sign-In button
- Error messages
- User profile stored in Firestore on signup

### Dashboard
- Displays daily random tip
- Shows AI reminder placeholder
- Quiz section with last score
- Pledge form
- User profile card

### Quiz Component
- Loads questions from Firestore
- Multiple choice format
- Score calculation and percentage
- Personalized feedback
- Score storage in Firestore

### Pledge Form
- Text area for water reduction goal
- PDF certificate generation using jsPDF
- Auto-download on pledge
- Pledge stored in Firestore

### Admin Panel
- Tab-based interface
- **Manage Tips**: Add/delete water conservation tips
- **Manage Quiz**: Add/delete quiz questions with options and correct answer
- **View Pledges**: See all user pledges with details

## Key Features Explained

### Authentication
```javascript
// Firebase handles auth state
useEffect(() => {
  const unsub = onAuthStateChanged(auth, (user) => {
    setUser(user)
  })
}, [])
```

### Quiz Storage
```javascript
// Save quiz score to Firestore
await setDoc(doc(db, 'quizScores', userId), {
  score: percentage,
  submittedAt: new Date()
})
```

### Certificate Generation
```javascript
// PDF generation with jsPDF
const doc = new jsPDF()
doc.text('Certificate content...', 105, 40)
doc.save('certificate.pdf')
```

### Bookmarking Tips
```javascript
// Store bookmarks in user subcollection
await addDoc(collection(db, 'users', userId, 'bookmarks'), {
  tipId: tip.id,
  title: tip.title,
  addedAt: new Date()
})
```

## Firebase Collections

### users
```json
{
  "uid": "string",
  "email": "string",
  "name": "string",
  "points": "number",
  "badges": "array",
  "isAdmin": "boolean",
  "createdAt": "timestamp"
}
```

### tips
```json
{
  "title": "string",
  "content": "string",
  "category": "string",
  "createdAt": "timestamp"
}
```

### quizQuestions
```json
{
  "question": "string",
  "options": ["array", "of", "strings"],
  "correctAnswer": "string",
  "createdAt": "timestamp"
}
```

### quizScores
```json
{
  "score": "number",
  "correct": "number",
  "total": "number",
  "submittedAt": "timestamp"
}
```

### pledges
```json
{
  "userId": "string",
  "email": "string",
  "name": "string",
  "waterReductionGoal": "string",
  "pledgedAt": "timestamp",
  "status": "string"
}
```

## Styling

Global styles in `styles.css`:
- Card-based layout
- Purple gradient theme (#667eea, #764ba2)
- Responsive grid
- Form styling
- Button variations

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| VITE_FIREBASE_API_KEY | ✅ | Firebase API key |
| VITE_FIREBASE_AUTH_DOMAIN | ✅ | Firebase auth domain |
| VITE_FIREBASE_PROJECT_ID | ✅ | Firebase project ID |
| VITE_FIREBASE_STORAGE_BUCKET | ✅ | Storage bucket URL |
| VITE_FIREBASE_MESSAGING_SENDER_ID | ✅ | Sender ID |
| VITE_FIREBASE_APP_ID | ✅ | Firebase app ID |
| VITE_BACKEND_URL | ❌ | Backend API URL |

## Dependencies

- `react@18` - UI framework
- `vite@5` - Build tool
- `firebase@9` - Auth & Firestore
- `jspdf@2` - PDF generation
- `@vitejs/plugin-react` - React support in Vite

## Development Tips

1. **Testing Firebase**: Use Firebase Emulator Suite for local testing
2. **Debug Auth**: Check Firebase Console → Authentication → Users
3. **View Firestore**: Firebase Console → Firestore Database → Collections
4. **Browser DevTools**: React DevTools + Redux DevTools

## Common Issues

| Issue | Solution |
|-------|----------|
| "undefined is not a function" | Check Firebase imports |
| Firestore permissions error | Update Firestore security rules |
| Login fails | Verify Firebase config in .env |
| PDF not downloading | Check browser console for jsPDF errors |

## Deployment

### Vercel
```bash
vercel
```

### Netlify
```bash
npm run build
# Deploy dist/ folder
```

### Firebase Hosting
```bash
npm install -g firebase-tools
firebase init hosting
firebase deploy
```

## License

MIT
