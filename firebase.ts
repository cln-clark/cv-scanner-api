import admin from 'firebase-admin';

export function initializeFirebase() {
    if (!process.env.FIREBASE_SERVICE_ACCOUNT_BASE64) {
        throw new Error('FIREBASE_SERVICE_ACCOUNT_BASE64 is not defined in .env');
    }

    const serviceAccount = JSON.parse(
        Buffer.from(process.env.FIREBASE_SERVICE_ACCOUNT_BASE64, 'base64').toString('utf-8')
    );

    admin.initializeApp({
        credential: admin.credential.cert(serviceAccount),
    });
}