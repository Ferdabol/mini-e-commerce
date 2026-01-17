import * as admin from 'firebase-admin';
import * as dotenv from 'dotenv';
import * as path from 'path';

// Load environment variables from .env file
dotenv.config({ path: path.join(__dirname, '../.env') });

// Validate required environment variables
const requiredEnvVars = [
  'FIREBASE_PROJECT_ID',
  'FIREBASE_PRIVATE_KEY',
  'FIREBASE_CLIENT_EMAIL',
];

const missingVars = requiredEnvVars.filter(
  (varName) => !process.env[varName],
);

if (missingVars.length > 0) {
  console.error(
    `❌ Missing environment variables: ${missingVars.join(', ')}`,
  );
  console.error(`📝 Please create a .env file in the backend directory with:`);
  console.error(`   FIREBASE_PROJECT_ID=your_project_id`);
  console.error(`   FIREBASE_PRIVATE_KEY=your_private_key`);
  console.error(`   FIREBASE_CLIENT_EMAIL=your_client_email`);
  console.error(`\n📚 See .env.example for details`);
  process.exit(1);
}

const serviceAccount = {
  projectId: process.env.FIREBASE_PROJECT_ID,
  privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
  clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
};

if (!admin.apps.length) {
  try {
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount as any),
      projectId: process.env.FIREBASE_PROJECT_ID,
    });
    console.log('✅ Firebase Admin initialized successfully');
  } catch (error) {
    console.error('❌ Failed to initialize Firebase Admin:', error);
    process.exit(1);
  }
}

export const db = admin.firestore();
