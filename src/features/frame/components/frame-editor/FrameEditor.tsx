import { ColorSelector } from "../color-selector";
import LayoutPreviewPanel from "../layout-preview-panel/LayoutPreviewPanel";
import { ThemeSelector } from "../theme-selector";
import type { PhotoSessionRecord } from "../../../../lib/indexed-db/photoSessionDb";
import { useEffect, useState } from "react";
import { getDefaultLayoutByPhotoCount } from "../../constants/layoutOptions";
type FrameEditorProps = {
    photoSession: PhotoSessionRecord;
};

export default function FrameEditor({ photoSession }: FrameEditorProps) {
    const [selectedFrameColor, setSelectedFrameColor] = useState("#FFFFFF");
    const defaultLayout = getDefaultLayoutByPhotoCount(photoSession.photoCount);
    const [selectedLayoutId, setSelectedLayoutId] = useState<string>(defaultLayout?.id ?? "");
    const [selectedThemeId, setSelectedThemeId] = useState<string | null>(null);
    useEffect(() => {
        setSelectedThemeId(null);
    }, [selectedLayoutId]);
    if (!defaultLayout) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="rounded-2xl bg-red-50 border border-red-100 p-5 text-sm font-bold text-red-600">
                    Layout default tidak ditemukan.
                </div>
            </div>
        );
    }

    return (
        <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-8 lg:py-10">
            <div className="grid grid-cols-1 lg:grid-cols-[420px_minmax(0,1fr)] xl:grid-cols-[460px_minmax(0,1fr)] gap-8 lg:gap-12 items-start">
                <LayoutPreviewPanel selectedThemeId={selectedThemeId} defaultLayout={defaultLayout} selectedLayoutId={selectedLayoutId} onSelectLayoutId={setSelectedLayoutId} photoSession={photoSession} selectedFrameColor={selectedFrameColor} />

                <section className="w-full">
                    <ColorSelector selectedFrameColor={selectedFrameColor} onSelectFrameColor={setSelectedFrameColor} />
                    <ThemeSelector layoutId={selectedLayoutId} selectedThemeId={selectedThemeId} onSelectTheme={setSelectedThemeId} />
                </section>
            </div>
        </section>
    )
}