import { AlertCircle, Camera } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import Webcam from "react-webcam";
import { CAMERA_VIDEO_CONSTRAINTS } from "../../constants/cameraConfig";
import { useTwoFingerGesture } from "../../../gesture";

export default function CameraPreviewPanel({ photoCount, timerDuration, capturedPhotoCount,
    isSessionComplete,
    onPhotoCaptured, }: { photoCount: number; timerDuration: number, capturedPhotoCount: number, isSessionComplete: boolean, onPhotoCaptured: (photo: string) => void }) {
    const webcamRef = useRef<Webcam | null>(null);
    const countdownIntervalRef = useRef<number | null>(null);
    const isCountdownRunningRef = useRef(false);
    const [isCameraReady, setIsCameraReady] = useState(false);
    const [cameraError, setCameraError] = useState("");
    const [countdownValue, setCountdownValue] = useState<number | null>(null);
    const [isCaptureLocked, setIsCaptureLocked] = useState(false);

    const {
        isGestureReady,
        isTwoFingerDetected,
    } = useTwoFingerGesture({
        webcamRef,
        enabled: isCameraReady,
    });

    function handleCameraReady() {
        setIsCameraReady(true);
        setCameraError("");
    }

    function handleCameraError(error: any) {
        setIsCameraReady(false);
        setCameraError(
            "Kamera tidak dapat diakses. Periksa izin kamera pada browser."
        );

        console.error("Camera error:", error);
    }

    const capturePhoto = useCallback(() => {
        const photoSrc = webcamRef.current?.getScreenshot();

        if (!photoSrc) {
            console.warn("Foto gagal diambil. Webcam belum siap.");
            return;
        }

        onPhotoCaptured(photoSrc);
    }, [onPhotoCaptured]);

    const startCountdownAndCapture = useCallback(() => {
        if (isCountdownRunningRef.current) return;
        if (isCaptureLocked) return;
        if (isSessionComplete) return;
        if (!isCameraReady) return;
        if (!isGestureReady) return;

        let currentCountdown = timerDuration;

        isCountdownRunningRef.current = true;
        setIsCaptureLocked(true);
        setCountdownValue(currentCountdown);

        countdownIntervalRef.current = window.setInterval(() => {
            currentCountdown -= 1;

            if (currentCountdown > 0) {
                setCountdownValue(currentCountdown);
                return;
            }

            if (countdownIntervalRef.current) {
                window.clearInterval(countdownIntervalRef.current);
                countdownIntervalRef.current = null;
            }

            setCountdownValue(null);
            capturePhoto();

            isCountdownRunningRef.current = false;

            window.setTimeout(() => {
                setIsCaptureLocked(false);
            }, 1500);
        }, 1000);
    }, [
        timerDuration,
        capturePhoto,
        isCaptureLocked,
        isSessionComplete,
        isCameraReady,
        isGestureReady,
    ]);

    useEffect(() => {
        if (!isTwoFingerDetected) return;
        if (cameraError) return;

        startCountdownAndCapture();
    }, [isTwoFingerDetected, cameraError, startCountdownAndCapture]);

    useEffect(() => {
        return () => {
            if (countdownIntervalRef.current) {
                window.clearInterval(countdownIntervalRef.current);
            }
        };
    }, []);


    return (
        <section className="w-full rounded-[28px] h-fit sm:rounded-[36px] bg-white/85 border border-pink-100 backdrop-blur-xl p-4 sm:p-5 md:p-6 shadow-sm">
            <div className="min-h-[360px] sm:min-h-[430px] lg:min-h-[500px] rounded-[24px] sm:rounded-[30px] bg-white border border-pink-100 overflow-hidden shadow-inner p-2">
                <div className="relative w-full sm:min-h-[320px] rounded-[24px] overflow-hidden ">
                    <Webcam
                        ref={webcamRef}
                        audio={false}
                        mirrored={true}
                        screenshotFormat="image/jpeg"
                        videoConstraints={CAMERA_VIDEO_CONSTRAINTS}
                        onUserMedia={handleCameraReady}
                        onUserMediaError={handleCameraError}
                        className="w-full h-full"
                    />

                    <div className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-sm border border-pink-100 text-xs font-bold text-pink-700 shadow-sm">
                        Mode {photoCount} Foto
                    </div>
                    <div className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-sm border border-pink-100 text-xs font-bold text-pink-700 shadow-sm">
                        Timer {timerDuration} Detik
                    </div>
                    <div className="absolute top-16 right-4 px-3 py-1.5 rounded-full bg-white/90 border border-pink-100 text-xs font-bold text-pink-700 shadow-sm">
                        {capturedPhotoCount}/{photoCount}
                    </div>
                    {countdownValue !== null && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/30 backdrop-blur-[2px]">
                            <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-full bg-white/95 border border-pink-100 shadow-2xl flex items-center justify-center">
                                <span className="text-6xl sm:text-7xl font-black text-pink-600">
                                    {countdownValue}
                                </span>
                            </div>
                        </div>
                    )}
                    <div className="absolute bottom-4 right-4 left-4 px-3 py-1.5 rounded-3xl bg-white/90 backdrop-blur-md border border-pink-100 p-4 shadow-sm">
                        <div className="flex items-center gap-3">
                            <div className="w-11 h-11 rounded-2xl bg-pink-100 text-pink-700 flex items-center justify-center shrink-0">
                                <Camera size={22} />
                            </div>

                            <div className="text-left">
                                <p className="text-sm font-black  text-slate-900">
                                    Siap Mengambil Foto
                                </p>

                                <p className="text-xs text-slate-500 mt-1">
                                    Gunakan pose dua jari untuk memulai sesi.
                                </p>
                            </div>
                        </div>
                    </div>

                    {!isCameraReady && !cameraError && (
                        <div className="absolute inset-0 flex items-center justify-center bg-white/70 backdrop-blur-sm">
                            <div className="text-center">
                                <div className="w-16 h-16 mx-auto rounded-3xl bg-pink-100 text-pink-700 flex items-center justify-center mb-4">
                                    <Camera size={28} />
                                </div>

                                <p className="text-sm font-black text-slate-900">
                                    Mengaktifkan Kamera
                                </p>

                                <p className="text-xs text-slate-500 mt-1">
                                    Izinkan akses kamera pada browser.
                                </p>
                            </div>
                        </div>
                    )}

                    {cameraError && (
                        <div className="absolute inset-0 flex items-center justify-center bg-white/80 backdrop-blur-sm p-6">
                            <div className="text-center max-w-sm">
                                <div className="w-16 h-16 mx-auto rounded-3xl bg-red-100 text-red-600 flex items-center justify-center mb-4">
                                    <AlertCircle size={28} />
                                </div>

                                <p className="text-sm font-black text-slate-900">
                                    Kamera Gagal Diakses
                                </p>

                                <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                                    {cameraError}
                                </p>
                            </div>
                        </div>
                    )}
                </div>

            </div>
        </section >
    );
}