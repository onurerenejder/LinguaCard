import admin from 'firebase-admin';
import dotenv from 'dotenv';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Initialize Firebase Admin SDK
const initializeFirebase = () => {
  try {
    // Check if Firebase is already initialized
    if (admin.apps.length === 0) {
      let serviceAccount;

      // Option 1: Try to use JSON file directly (if SERVICE_ACCOUNT_PATH is set)
      const serviceAccountPath = process.env.SERVICE_ACCOUNT_PATH;
      if (serviceAccountPath) {
        try {
          const serviceAccountFile = readFileSync(serviceAccountPath, 'utf8');
          serviceAccount = JSON.parse(serviceAccountFile);
          console.log('✅ Using service account JSON file');
        } catch (error) {
          console.error('❌ Error reading service account JSON file:', error.message);
          throw new Error('Failed to read service account JSON file');
        }
      } else {
        // Option 2: Use environment variables
        let privateKey = process.env.FIREBASE_PRIVATE_KEY || '';

        // Check if private key is still placeholder
        if (privateKey.includes('Your private key here') || privateKey.length < 100) {
          throw new Error(
            'Private key is not configured. Please:\n' +
            '1. Download service account JSON from Firebase Console\n' +
            '2. Run: node scripts/convert-json-to-env.js path/to/your-service-account.json\n' +
            '   OR manually copy values from JSON to .env file\n' +
            '   OR set SERVICE_ACCOUNT_PATH in .env to point to your JSON file'
          );
        }

        // Remove quotes if present
        if (privateKey.startsWith('"') && privateKey.endsWith('"')) {
          privateKey = privateKey.slice(1, -1);
        }

        // Replace escaped newlines with actual newlines
        privateKey = privateKey.replace(/\\n/g, '\n');

        // Validate private key format
        if (!privateKey.includes('BEGIN PRIVATE KEY') || !privateKey.includes('END PRIVATE KEY')) {
          throw new Error(
            'Invalid private key format. Make sure you copied the entire key including ' +
            '-----BEGIN PRIVATE KEY----- and -----END PRIVATE KEY-----\n' +
            'Tip: Use the convert script: node scripts/convert-json-to-env.js path/to/json'
          );
        }

        serviceAccount = {
          projectId: process.env.FIREBASE_PROJECT_ID,
          privateKeyId: process.env.FIREBASE_PRIVATE_KEY_ID,
          privateKey: privateKey,
          clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
          clientId: process.env.FIREBASE_CLIENT_ID,
          authUri: process.env.FIREBASE_AUTH_URI,
          tokenUri: process.env.FIREBASE_TOKEN_URI,
          authProviderX509CertUrl: process.env.FIREBASE_AUTH_PROVIDER_X509_CERT_URL,
          clientX509CertUrl: process.env.FIREBASE_CLIENT_X509_CERT_URL,
        };

        // Validate required fields
        if (!serviceAccount.projectId || !serviceAccount.privateKey || !serviceAccount.clientEmail) {
          throw new Error(
            'Missing required Firebase configuration. Please check your .env file.\n' +
            'Required fields: FIREBASE_PROJECT_ID, FIREBASE_PRIVATE_KEY, FIREBASE_CLIENT_EMAIL'
          );
        }
      }

      admin.initializeApp({
        credential: admin.credential.cert(serviceAccount),
      });

      console.log('✅ Firebase Admin SDK initialized successfully');
    }
  } catch (error) {
    console.error('❌ Error initializing Firebase Admin SDK:', error.message);
    console.error('\n💡 Quick fix options:');
    console.error('Option 1: Use the conversion script');
    console.error('   node scripts/convert-json-to-env.js path/to/service-account.json');
    console.error('\nOption 2: Use JSON file directly');
    console.error('   Add to .env: SERVICE_ACCOUNT_PATH=./path/to/service-account.json');
    console.error('\nOption 3: Manual setup');
    console.error('   See backend/FIREBASE_SETUP.md for detailed instructions');
    throw error;
  }
};

// Initialize Firebase on module load
initializeFirebase();

// Export Firestore instance
export const db = admin.firestore();

export default admin;
