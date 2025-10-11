import { initializeApp, getApp, getApps } from "firebase/app";
import { getAnalytics, isSupported, type Analytics } from "firebase/analytics";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
    apiKey: "AIzaSyDyJiZHtr3p8LzZv-aR4fSvJgvoDv79xvE",
    authDomain: "folioforge-rj6pg.firebaseapp.com",
    projectId: "folioforge-rj6pg",
    storageBucket: "folioforge-rj6pg.firebasestorage.app",
    messagingSenderId: "159829935619",
    appId: "1:159829935619:web:b1b9d21dffc682ee43b036",
    measurementId: "G-C5X5X4BYHL"
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
const storage = getStorage(app);

// This promise will only resolve to an analytics instance on the client.
const analytics = new Promise<Analytics | null>((resolve) => {
    if (typeof window !== "undefined") {
        isSupported().then((supported) => {
            if (supported && firebaseConfig.measurementId) {
                resolve(getAnalytics(app));
            } else {
                resolve(null);
            }
        });
    } else {
        resolve(null);
    }
});

export { app, analytics, storage };
