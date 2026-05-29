import { useCallback, useState, useEffect } from "react";

import { CameraPreviewPanel } from "../../../camera";
import { SessionControlPanel } from "../session-control-panel";
import { PhotoPreviewPanel } from "../photo-preview-panel";
import { SessionSettingsModal } from "../session-settings-modal";
import { DurationSettingsModal } from "../duration-settings-modal";
import { useNavigate } from "react-router";
import { savePhotoSession } from "../../../../lib/indexed-db/photoSessionDb";

type CapturedPhoto = {
    id: string;
    src: string;
};

export default function PhotoSession() {
    const [activeModal, setActiveModal] = useState<string | null>(null);
    const [photoCount, setPhotoCount] = useState(4);
    const [timerDuration, setTimerDuration] = useState(3);
    const [capturedPhotos, setCapturedPhotos] = useState<CapturedPhoto[]>([]);
    const navigate = useNavigate();

    const [savedSessionId, setSavedSessionId] = useState<string | null>(null);
    const [isSavingSession, setIsSavingSession] = useState(false);
    const [saveSessionError, setSaveSessionError] = useState("");

    const isSessionComplete = capturedPhotos.length >= photoCount;

    function handleSelectPhotoCount(value: number) {
        setPhotoCount(value);
        setActiveModal(null);
    }

    function handleSelectTimerDuration(value: number) {
        setTimerDuration(value);
        setActiveModal(null);
    }
    const handlePhotoCaptured = useCallback(
        (photoSrc: string) => {
            setCapturedPhotos((prevPhotos) => {
                if (prevPhotos.length >= photoCount) {
                    return prevPhotos;
                }

                return [
                    ...prevPhotos,
                    {
                        id: crypto.randomUUID(),
                        src: photoSrc,
                    },
                ];
            });
        },
        [photoCount]
    );

    useEffect(() => {
        if (!isSessionComplete) return;
        if (savedSessionId) return;
        if (capturedPhotos.length !== photoCount) return;

        async function saveCompletedSession() {
            try {
                setIsSavingSession(true);
                setSaveSessionError("");

                const sessionId = crypto.randomUUID();

                await savePhotoSession({
                    id: sessionId,
                    photoCount,
                    timerDuration,
                    photos: capturedPhotos,
                    status: "completed",
                    createdAt: new Date().toISOString(),
                });

                setSavedSessionId(sessionId);
            } catch (error) {
                console.error("Save photo session error:", error);
                setSaveSessionError("Gagal menyimpan sesi foto.");
            } finally {
                setIsSavingSession(false);
            }
        }

        saveCompletedSession();
    }, [
        isSessionComplete,
        savedSessionId,
        capturedPhotos,
        photoCount,
        timerDuration,
    ]);

    function handleGoToResult() {
        if (!savedSessionId) return;

        navigate(`/photobooth/result?sessionId=${savedSessionId}`);
    }
    function handleResetPhotos() {
        setCapturedPhotos([]);
        setSavedSessionId(null);
        setSaveSessionError("");
    }
    return (
        <>
            <div className="grid grid-cols-1 lg:grid-cols-[96px_minmax(0,1fr)_280px] xl:grid-cols-[112px_minmax(0,720px)_300px] xl:justify-center gap-5 lg:gap-6 items-stretch">
                <SessionControlPanel
                    onOpenSession={() => setActiveModal("session")}
                    onOpenDuration={() => setActiveModal("duration")}
                />

                <CameraPreviewPanel timerDuration={timerDuration} capturedPhotoCount={capturedPhotos.length}
                    isSessionComplete={isSessionComplete}
                    onPhotoCaptured={handlePhotoCaptured} photoCount={photoCount} />

                <PhotoPreviewPanel
                    photoCount={photoCount}
                    capturedPhotos={capturedPhotos}
                    isSessionComplete={isSessionComplete}
                    isSavingSession={isSavingSession}
                    saveSessionError={saveSessionError}
                    onResetPhotos={handleResetPhotos}
                    onGoToResult={handleGoToResult}
                />
            </div>

            {activeModal === "session" && (
                <SessionSettingsModal
                    selectedPhotoCount={photoCount}
                    onSelectPhotoCount={handleSelectPhotoCount}
                    onClose={() => setActiveModal(null)}
                />
            )}

            {activeModal === "duration" && (
                <DurationSettingsModal selectedTimerDuration={timerDuration}
                    onSelectTimerDuration={handleSelectTimerDuration}
                    onClose={() => setActiveModal(null)} />
            )}
        </>
    );
}