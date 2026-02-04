# Quick Setup Guide

## Step-by-Step Setup Instructions

### 1. Firebase Setup

**Your Firebase Project Details:**
- Project Name: `english`
- Project ID: `english-ee6ef`
- Project Number: `379369426256`

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project: **english** (english-ee6ef)
3. Enable **Firestore Database**:
   - Go to Firestore Database
   - Click "Create database"
   - Start in **test mode** (for development)
   - Choose a location

4. Get Service Account Credentials:
   - Go to Project Settings → Service Accounts
   - Click "Generate new private key"
   - Save the JSON file (you'll need these values)

5. Create Firestore Indexes:
   - Go to Firestore Database → Indexes
   - Create these composite indexes:
   
   **Index 1:**
   - Collection ID: `words`
   - Fields: `userId` (Ascending), `status` (Ascending)
   
   **Index 2:**
   - Collection ID: `words`
   - Fields: `userId` (Ascending), `learnedAt` (Descending)
   
   **Index 3:**
   - Collection ID: `notes`
   - Fields: `userId` (Ascending), `createdAt` (Descending)

### 2. Backend Setup

**For Windows (PowerShell):**
```powershell
# Navigate to backend
cd backend

# Install dependencies
npm install

# Copy environment template
Copy-Item .env.example .env

# Edit .env file with your Firebase credentials
# Project ID is already set: english-ee6ef
# You need to add the remaining values from the service account JSON file:
# - FIREBASE_PRIVATE_KEY_ID
# - FIREBASE_PRIVATE_KEY
# - FIREBASE_CLIENT_EMAIL
# - FIREBASE_CLIENT_ID
# - FIREBASE_CLIENT_X509_CERT_URL

# Start the server
npm run dev
```

**For Linux/Mac (Bash):**
```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Copy environment template
cp .env.example .env

# Edit .env file with your Firebase credentials
# Project ID is already set: english-ee6ef
# You need to add the remaining values from the service account JSON file:
# - FIREBASE_PRIVATE_KEY_ID
# - FIREBASE_PRIVATE_KEY
# - FIREBASE_CLIENT_EMAIL
# - FIREBASE_CLIENT_ID
# - FIREBASE_CLIENT_X509_CERT_URL

# Start the server
npm run dev
```

**Backend should run on:** `http://localhost:5000`

### 3. Frontend Setup

**For Windows (PowerShell):**
```powershell
# Navigate to frontend (in a new terminal)
cd frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```

**For Linux/Mac (Bash):**
```bash
# Navigate to frontend (in a new terminal)
cd frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```

**Frontend should run on:** `http://localhost:5173`

### 4. Verify Setup

1. Open `http://localhost:5173` in your browser
2. Navigate to "Learning" page
3. Add a test word (e.g., "Hello" / "Merhaba")
4. The word should appear in the flashcard
5. Click the flashcard to flip and see the Turkish meaning
6. Mark it as learned

### 5. Troubleshooting

**Backend won't start:**
- Check that all Firebase credentials in `.env` are correct
- Ensure Firestore is enabled in Firebase Console
- Verify the PORT is not already in use

**Frontend can't connect to backend:**
- Ensure backend is running on port 5000
- Check `VITE_API_URL` in frontend `.env` (if created)
- Check browser console for CORS errors

**Firestore errors:**
- Ensure all required indexes are created
- Check that Firestore is in test mode (for development)
- Verify collection names match exactly: `words` and `notes`

**3D flip animation not working:**
- Ensure you're using a modern browser (Chrome, Firefox, Safari)
- Check browser console for errors

### 6. Production Deployment

**Backend:**
- Set `NODE_ENV=production` in `.env`
- Use a process manager like PM2
- Set up proper Firestore security rules

**Frontend:**
- Run `npm run build`
- Deploy the `dist/` folder to a static hosting service
- Update `VITE_API_URL` to point to your production backend

## Next Steps

- Add Firebase Authentication for multi-user support
- Implement Firestore security rules
- Add more language pairs
- Add spaced repetition algorithm
- Add word difficulty levels
- Export/import functionality
