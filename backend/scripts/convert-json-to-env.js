import { readFileSync, writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

/**
 * Helper script to convert Firebase service account JSON to .env format
 * 
 * Usage: node scripts/convert-json-to-env.js path/to/service-account.json
 */

const jsonFilePath = process.argv[2];

if (!jsonFilePath) {
  console.error('❌ Please provide the path to your Firebase service account JSON file');
  console.log('\nUsage: node scripts/convert-json-to-env.js path/to/service-account.json');
  process.exit(1);
}

try {
  // Read the JSON file
  const jsonContent = readFileSync(jsonFilePath, 'utf8');
  const serviceAccount = JSON.parse(jsonContent);

  // Generate .env content
  const envContent = `# Firebase Admin SDK Configuration
# Generated from: ${jsonFilePath}
# Project Name: ${serviceAccount.project_id}
FIREBASE_PROJECT_ID=${serviceAccount.project_id}
FIREBASE_PRIVATE_KEY_ID=${serviceAccount.private_key_id}
FIREBASE_PRIVATE_KEY="${serviceAccount.private_key.replace(/\n/g, '\\n')}"
FIREBASE_CLIENT_EMAIL=${serviceAccount.client_email}
FIREBASE_CLIENT_ID=${serviceAccount.client_id}
FIREBASE_AUTH_URI=${serviceAccount.auth_uri}
FIREBASE_TOKEN_URI=${serviceAccount.token_uri}
FIREBASE_AUTH_PROVIDER_X509_CERT_URL=${serviceAccount.auth_provider_x509_cert_url}
FIREBASE_CLIENT_X509_CERT_URL=${serviceAccount.client_x509_cert_url}

# Server Configuration
PORT=5000
NODE_ENV=development

# CORS Configuration
FRONTEND_URL=http://localhost:5173
`;

  // Write to .env file
  const envPath = join(__dirname, '..', '.env');
  writeFileSync(envPath, envContent, 'utf8');

  console.log('✅ Successfully converted JSON to .env format!');
  console.log(`📝 .env file created at: ${envPath}`);
  console.log('\n⚠️  Security reminder: Never commit .env file to version control!');

} catch (error) {
  console.error('❌ Error converting JSON to .env:', error.message);
  process.exit(1);
}
