import { openPoseboothDb, PHOTO_SESSION_STORE } from "./indexedDb";

export type CapturedPhoto = {
    id: string;
    src: string;
};

export type PhotoSessionRecord = {
    id: string;
    photoCount: number;
    timerDuration: number;
    photos: CapturedPhoto[];
    status: "completed";
    createdAt: string;
};

export async function savePhotoSession(
    session: PhotoSessionRecord
): Promise<PhotoSessionRecord> {
    const db = await openPoseboothDb();

    return new Promise((resolve, reject) => {
        const transaction = db.transaction(PHOTO_SESSION_STORE, "readwrite");
        const store = transaction.objectStore(PHOTO_SESSION_STORE);

        const request = store.put(session);

        request.onsuccess = () => {
            resolve(session);
        };

        request.onerror = () => {
            reject(request.error);
        };

        transaction.oncomplete = () => {
            db.close();
        };

        transaction.onerror = () => {
            reject(transaction.error);
            db.close();
        };
    });
}

export async function getPhotoSessionById(
    sessionId: string
): Promise<PhotoSessionRecord | null> {
    const db = await openPoseboothDb();

    return new Promise((resolve, reject) => {
        const transaction = db.transaction(PHOTO_SESSION_STORE, "readonly");
        const store = transaction.objectStore(PHOTO_SESSION_STORE);

        const request = store.get(sessionId);

        request.onsuccess = () => {
            resolve(request.result ?? null);
        };

        request.onerror = () => {
            reject(request.error);
        };

        transaction.oncomplete = () => {
            db.close();
        };

        transaction.onerror = () => {
            reject(transaction.error);
            db.close();
        };
    });
}

export async function getLatestPhotoSession(): Promise<PhotoSessionRecord | null> {
    const db = await openPoseboothDb();

    return new Promise((resolve, reject) => {
        const transaction = db.transaction(PHOTO_SESSION_STORE, "readonly");
        const store = transaction.objectStore(PHOTO_SESSION_STORE);
        const index = store.index("createdAt");

        const request = index.openCursor(null, "prev");

        request.onsuccess = () => {
            const cursor = request.result;

            if (!cursor) {
                resolve(null);
                return;
            }

            resolve(cursor.value);
        };

        request.onerror = () => {
            reject(request.error);
        };

        transaction.oncomplete = () => {
            db.close();
        };

        transaction.onerror = () => {
            reject(transaction.error);
            db.close();
        };
    });
}

export async function clearPhotoSessions(): Promise<void> {
    const db = await openPoseboothDb();

    return new Promise((resolve, reject) => {
        const transaction = db.transaction(PHOTO_SESSION_STORE, "readwrite");
        const store = transaction.objectStore(PHOTO_SESSION_STORE);

        const request = store.clear();

        request.onsuccess = () => {
            resolve();
        };

        request.onerror = () => {
            reject(request.error);
        };

        transaction.oncomplete = () => {
            db.close();
        };

        transaction.onerror = () => {
            reject(transaction.error);
            db.close();
        };
    });
}