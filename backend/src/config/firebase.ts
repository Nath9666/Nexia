import * as admin from "firebase-admin";
import { config } from "./environment";
import { logger } from "../utils/logger";

let firebaseApp: admin.app.App | null = null;

export const initializeFirebase = (): admin.app.App => {
    if (firebaseApp) {
        return firebaseApp;
    }

    try {
        firebaseApp = admin.initializeApp({
            credential: admin.credential.cert({
                projectId: config.firebase.projectId,
                clientEmail: config.firebase.clientEmail,
                privateKey: config.firebase.privateKey,
            }),
        });

        logger.info("✅ Firebase Admin SDK initialized");
        return firebaseApp;
    } catch (error) {
        logger.error("❌ Failed to initialize Firebase Admin SDK:", error);
        throw error;
    }
};

export const getFirebaseAuth = (): admin.auth.Auth => {
    if (!firebaseApp) {
        initializeFirebase();
    }
    return admin.auth();
};

export const verifyFirebaseToken = async (
    idToken: string
): Promise<admin.auth.DecodedIdToken> => {
    const auth = getFirebaseAuth();
    return auth.verifyIdToken(idToken);
};

export default {
    initializeFirebase,
    getFirebaseAuth,
    verifyFirebaseToken,
};
