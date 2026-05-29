import { useEffect, useRef, useState } from "react";
import type { RefObject } from "react";
import Webcam from "react-webcam";
import {
    FilesetResolver,
    GestureRecognizer,
} from "@mediapipe/tasks-vision";

import { GESTURE_CONFIG } from "../constants/gestureConfig";

type UseTwoFingerGestureParams = {
    webcamRef: RefObject<Webcam | null>;
    enabled: boolean;
};

export function useTwoFingerGesture({
    webcamRef,
    enabled,
}: UseTwoFingerGestureParams) {
    const recognizerRef = useRef<GestureRecognizer | null>(null);
    const animationFrameRef = useRef<number | null>(null);

    const [isGestureReady, setIsGestureReady] = useState(false);
    const [gestureError, setGestureError] = useState("");
    const [gestureName, setGestureName] = useState("None");
    const [gestureScore, setGestureScore] = useState(0);
    const [isTwoFingerDetected, setIsTwoFingerDetected] = useState(false);

    useEffect(() => {
        let isMounted = true;

        async function initGestureRecognizer() {
            try {
                const vision = await FilesetResolver.forVisionTasks(
                    GESTURE_CONFIG.wasmPath
                );

                const recognizer = await GestureRecognizer.createFromOptions(vision, {
                    baseOptions: {
                        modelAssetPath: GESTURE_CONFIG.modelPath,
                        delegate: "GPU",
                    },
                    runningMode: "VIDEO",
                    numHands: 1,
                });

                if (!isMounted) return;

                recognizerRef.current = recognizer;
                setIsGestureReady(true);
                setGestureError("");
            } catch (error) {
                console.error("Gesture recognizer error:", error);

                if (!isMounted) return;

                setIsGestureReady(false);
                setGestureError("Gesture scanner gagal dimuat.");
            }
        }

        initGestureRecognizer();

        return () => {
            isMounted = false;

            if (animationFrameRef.current) {
                cancelAnimationFrame(animationFrameRef.current);
            }

            recognizerRef.current?.close();
            recognizerRef.current = null;
        };
    }, []);

    useEffect(() => {
        if (!enabled || !isGestureReady) return;

        function scanGesture() {
            const recognizer = recognizerRef.current;
            const webcam = webcamRef.current;
            const video = webcam?.video;

            if (!recognizer || !video || video.readyState < 2) {
                animationFrameRef.current = requestAnimationFrame(scanGesture);
                return;
            }

            const result = recognizer.recognizeForVideo(video, performance.now());
            const topGesture = result.gestures?.[0]?.[0];

            const detectedGestureName = topGesture?.categoryName ?? "None";
            const detectedGestureScore = topGesture?.score ?? 0;

            const detectedTwoFinger =
                detectedGestureName === GESTURE_CONFIG.targetGesture &&
                detectedGestureScore >= GESTURE_CONFIG.confidenceThreshold;

            setGestureName(detectedGestureName);
            setGestureScore(detectedGestureScore);
            setIsTwoFingerDetected(detectedTwoFinger);

            animationFrameRef.current = requestAnimationFrame(scanGesture);
        }

        scanGesture();

        return () => {
            if (animationFrameRef.current) {
                cancelAnimationFrame(animationFrameRef.current);
            }
        };
    }, [enabled, isGestureReady, webcamRef]);

    return {
        isGestureReady,
        gestureError,
        gestureName,
        gestureScore,
        isTwoFingerDetected,
    };
}