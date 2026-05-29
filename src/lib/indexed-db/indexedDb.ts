const DB_NAME = "posebooth-db";
const DB_VERSION = 1;

export const PHOTO_SESSION_STORE = "photo_sessions";

export function openPoseboothDb(): Promise<IDBDatabase> {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open(DB_NAME, DB_VERSION);

        request.onerror = () => {
            reject(request.error);
        };

        request.onsuccess = () => {
            resolve(request.result);
        };

        request.onupgradeneeded = () => {
            const db = request.result;

            if (!db.objectStoreNames.contains(PHOTO_SESSION_STORE)) {
                const store = db.createObjectStore(PHOTO_SESSION_STORE, {
                    keyPath: "id",
                });

                store.createIndex("createdAt", "createdAt", {
                    unique: false,
                });
            }
        };
    });
}