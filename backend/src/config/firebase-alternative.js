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
            '-----BEGIN PRIVATE KEY----- and -----END PRIVATE KEY-----'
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
    console.error('\n💡 Troubleshooting tips:');
    console.error('1. Make sure you downloaded the service account JSON from Firebase Console');
    console.error('2. Check that all values in .env are correct');
    console.error('3. For private key, keep it on one line with \\n for newlines');
    console.error('4. Alternative: Set SERVICE_ACCOUNT_PATH in .env to point to your JSON file');
    throw error;
  }
};

// Initialize Firebase on module load
initializeFirebase();

// Export Firestore instance
export const db = admin.firestore();

export default admin;
