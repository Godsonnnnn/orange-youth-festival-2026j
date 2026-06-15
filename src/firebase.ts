import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore, doc, getDocFromServer } from "firebase/firestore";

// The required project configuration as mandated by user
export const firebaseConfig = {
  apiKey: "AIzaSyCbZlCbImmMrxa34o-Lg3HzpZsI9vIA1q8",
  authDomain: "orange-youth-festival-2026.firebaseapp.com",
  projectId: "orange-youth-festival-2026",
  storageBucket: "orange-youth-festival-2026.firebasestorage.app",
  messagingSenderId: "120076669141",
  appId: "1:120076669141:web:3fab929c74effd0519925c",
  measurementId: "G-ZCFFQ3VM8T"
};

// Partially mask the API key for secure inspection/reporting
const maskKey = (key: string) => {
  if (!key) return "UNDEFINED/EMPTY";
  if (key.length > 8) {
    return `${key.substring(0, 4)}...${key.substring(key.length - 4)}`;
  }
  return "***";
};

console.log("=========================================");
console.log("ACTIVE FIREBASE INITIALIZATION CONFIG:");
console.log("Project ID:    ", firebaseConfig.projectId);
console.log("Auth Domain:   ", firebaseConfig.authDomain);
console.log("Storage Bucket:", firebaseConfig.storageBucket);
console.log("API Key:       ", maskKey(firebaseConfig.apiKey));
console.log("App ID:        ", firebaseConfig.appId ? "PRESENT (" + firebaseConfig.appId.length + " chars)" : "UNDEFINED/EMPTY");
console.log("=========================================");

export let app: any = null;
export let db: any = null;
export let auth: any = null;
export let firebaseInitError: string | null = null;

try {
  app = initializeApp(firebaseConfig);
  db = getFirestore(app);
  auth = getAuth(app);
} catch (error: any) {
  console.error("Firebase Initialization Failed: ", error);
  firebaseInitError = error?.message || String(error);
}

// CRITICAL CONSTRAINT: Validate Connection to Firestore on boot
async function testConnection() {
  if (!db) {
    console.warn("Skipping connection validation: db is not initialized.");
    return;
  }
  try {
    await getDocFromServer(doc(db, "test", "connection"));
    console.log("Firebase connection verified successfully.");
  } catch (error) {
    if (error instanceof Error && error.message.includes("offline")) {
      console.error("Please check your Firebase configuration. Client is offline.");
    } else {
      console.log("Firebase initialized. Seed/ready checks starting.");
    }
  }
}
testConnection();

// Firestore Robust Error Reporting Infrastructure per the Skill Guide
export enum OperationType {
  CREATE = "create",
  UPDATE = "update",
  DELETE = "delete",
  LIST = "list",
  GET = "get",
  WRITE = "write",
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth?.currentUser?.uid,
      email: auth?.currentUser?.email,
      emailVerified: auth?.currentUser?.emailVerified,
      isAnonymous: auth?.currentUser?.isAnonymous,
      tenantId: auth?.currentUser?.tenantId,
      providerInfo: auth?.currentUser?.providerData?.map((provider: any) => ({
        providerId: provider.providerId,
        email: provider.email,
      })) || [],
    },
    operationType,
    path,
  };
  console.error("Firestore Error Detailed: ", JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}
