import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";

import { FrameEditor } from "../features/frame";
import {
    getLatestPhotoSession,
    getPhotoSessionById,
} from "../lib/indexed-db/photoSessionDb";
import type {
    PhotoSessionRecord
} from "../lib/indexed-db/photoSessionDb";

export default function ResultPage() {
    const [searchParams] = useSearchParams();

    const [photoSession, setPhotoSession] =
        useState<PhotoSessionRecord | null>(null);

    const [isLoading, setIsLoading] = useState(true);
    const [errorMessage, setErrorMessage] = useState("");

    useEffect(() => {
        async function loadPhotoSession() {
            try {
                setIsLoading(true);
                setErrorMessage("");

                const sessionId = searchParams.get("sessionId");

                const session = sessionId
                    ? await getPhotoSessionById(sessionId)
                    : await getLatestPhotoSession();

                if (!session) {
                    setErrorMessage("Data sesi foto tidak ditemukan.");
                    return;
                }

                setPhotoSession(session);
            } catch (error) {
                console.error("Load photo session error:", error);
                setErrorMessage("Gagal mengambil data foto dari IndexedDB.");
            } finally {
                setIsLoading(false);
            }
        }

        loadPhotoSession();
    }, [searchParams]);

    if (isLoading) {
        return (
            <main className="min-h-screen bg-gradient-to-br from-white via-pink-50 to-white flex items-center justify-center px-4">
                <div className="rounded-3xl bg-white border border-pink-100 px-6 py-5 shadow-sm text-center">
                    <p className="text-sm font-black text-slate-900">
                        Memuat hasil foto...
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                        Mengambil data dari IndexedDB.
                    </p>
                </div>
            </main>
        );
    }

    if (errorMessage || !photoSession) {
        return (
            <main className="min-h-screen bg-gradient-to-br from-white via-pink-50 to-white flex items-center justify-center px-4">
                <div className="max-w-md rounded-3xl bg-white border border-red-100 px-6 py-5 shadow-sm text-center">
                    <p className="text-sm font-black text-slate-900">
                        Data Foto Tidak Tersedia
                    </p>

                    <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                        {errorMessage}
                    </p>

                    <a
                        href="/photobooth"
                        className="inline-flex mt-5 px-5 py-3 rounded-2xl bg-pink-600 text-white text-sm font-black hover:bg-pink-700 transition"
                    >
                        Kembali ke Photobooth
                    </a>
                </div>
            </main>
        );
    }

    return (
        <FrameEditor photoSession={photoSession} />
    );
}