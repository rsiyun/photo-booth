import { useMemo, useRef } from "react";

import { ResultActionButtons } from "../result-action-buttons";
import { LayoutSelector } from "../layout-selector";
import { FrameCanvasPreview, type FrameCanvasPreviewHandle } from "../frame-canvas-preview";

import type { PhotoSessionRecord } from "../../../../lib/indexed-db/photoSessionDb";

import {
    getLayoutById,
    type LayoutOption,
} from "../../constants/layoutOptions";
import { getThemeById } from "../../constants/themeOptions";
import { useNavigate } from "react-router";

type LayoutPreviewPanelProps = {
    photoSession: PhotoSessionRecord;
    selectedFrameColor: string;
    selectedLayoutId: string;
    selectedThemeId: string | null;
    defaultLayout: LayoutOption;
    onSelectLayoutId: (layoutId: string) => void;
};

export default function LayoutPreviewPanel({
    photoSession,
    selectedFrameColor,
    selectedLayoutId,
    selectedThemeId,
    defaultLayout,
    onSelectLayoutId,
}: LayoutPreviewPanelProps) {
    const canvasRef = useRef<FrameCanvasPreviewHandle | null>(null);
    const navigate = useNavigate()

    const selectedLayout = useMemo(() => {
        return getLayoutById(selectedLayoutId) ?? defaultLayout;
    }, [selectedLayoutId, defaultLayout]);

    const handleDownloadJpg = () => {
        const dataUrl = canvasRef.current?.exportJpg();

        if (!dataUrl) {
            console.error("Canvas belum siap untuk diexport.");
            return;
        }

        const link = document.createElement("a");
        link.href = dataUrl;
        link.download = `photobooth-${Date.now()}.jpg`;

        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const selectedTheme = getThemeById(selectedThemeId);

    if (!selectedLayout) {
        return (
            <section className="w-full">
                <div className="rounded-3xl bg-red-50 border border-red-100 p-5 text-sm font-bold text-red-600">
                    Layout tidak tersedia untuk jumlah foto ini.
                </div>
            </section>
        );
    }

    return (
        <section className="w-full">
            <div className="flex justify-center mb-6">
                <LayoutSelector
                    photoCount={photoSession.photoCount}
                    selectedLayoutId={selectedLayoutId}
                    onSelectLayout={onSelectLayoutId}
                />
            </div>
            <FrameCanvasPreview
                ref={canvasRef}
                photoSession={photoSession}
                selectedLayout={selectedLayout}
                selectedTheme={selectedTheme}
                selectedFrameColor={selectedFrameColor}
            />

            <ResultActionButtons onDownloadJpg={handleDownloadJpg} onRepeat={() => navigate(-1)} />
        </section>
    );
}