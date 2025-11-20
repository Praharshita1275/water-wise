# Water Wise - Backend API

Express.js server for Water Wise portal with AI-powered water conservation reminders.

## Features

- 🤖 OpenAI GPT-3.5 integration for personalized reminders
- 🔥 Firebase Admin SDK for database access
- 🚀 RESTful API endpoints
- 📊 User quiz and bookmark analysis
- ⚡ Fast and lightweight

## Installation

```bash
npm install
```

## Configuration

Create `.env` file with Firebase Admin credentials and OpenAI API key:

```env
FIREBASE_PROJECT_ID=your_project_id
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
FIREBASE_CLIENT_EMAIL=your_service_account@project.iam.gserviceaccount.com
OPENAI_API_KEY=sk-...
PORT=3001
```

## Running

**Development (with auto-reload):**
```bash
npm run dev
```

**Production:**
```bash
npm start
```

Server runs on `http://localhost:3001`

## API Endpoints

### Health Check
```
GET /health
Response: { "status": "ok" }
```

### Generate Reminder for User
```
POST /api/reminder/:userId
Response: { "reminder": "personalized reminder text" }
```

**Example:**
```bash
curl -X POST http://localhost:3001/api/reminder/user123
```

### Get All Users' Reminders
```
GET /api/reminders
Response: { "reminders": [{ "userId": "...", "reminder": "..." }, ...] }
```

## How AI Reminders Work

1. Fetch user profile data from Firestore
2. Get user's quiz score
3. Get user's bookmarked tips
4. Build personalized prompt for OpenAI
5. Generate reminder using GPT-3.5-turbo
6. Return reminder text

### Reminder Prompt Example
```
Generate a personalized water conservation reminder for a user with the following profile:
- Quiz Score: 85%
- Interested Tips: Take Shorter Showers, Fix Leaking Toilets
- Member Email: user@example.com

The reminder should be:
- Brief (1-2 sentences)
- Personalized based on their interests
- Actionable and specific
- Encouraging

Return only the reminder text, no JSON or extra formatting.
```

## Firebase Setup

1. Create service account key in Firebase Console
2. Download JSON key file
3. Extract credentials into `.env`:
   - `FIREBASE_PROJECT_ID`
   - `FIREBASE_PRIVATE_KEY`
   - `FIREBASE_CLIENT_EMAIL`

## Required Collections in Firestore

- `users` - User profiles
- `quizScores` - User quiz scores
- `users/{userId}/bookmarks` - User bookmarked tips

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| FIREBASE_PROJECT_ID | ✅ | Firebase project ID |
| FIREBASE_PRIVATE_KEY | ✅ | Private key from service account |
| FIREBASE_CLIENT_EMAIL | ✅ | Service account email |
| OPENAI_API_KEY | ❌ | OpenAI API key (optional) |
| PORT | ❌ | Server port (default: 3001) |

## Error Handling

- Missing user: Returns "User not found"
- No quiz score: Defaults to 0%
- OpenAI unavailable: Returns fallback message

## CORS

Configured to accept requests from frontend at `http://localhost:3000`

## Dependencies

- `firebase-admin` - Firebase Admin SDK
- `express` - Web framework
- `openai` - OpenAI API client
- `cors` - CORS middleware
- `dotenv` - Environment variables

## Development

```bash
npm run dev
```

Watches for file changes and auto-restarts server using nodemon.

## Debugging

Enable Firebase debug mode:
```javascript
process.env.DEBUG = 'firebase:*'
```

## License

MIT
