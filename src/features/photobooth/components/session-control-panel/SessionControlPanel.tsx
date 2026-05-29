// src/features/photobooth/components/session-control-panel/SessionControlPanel.jsx

import { Image, Timer } from "lucide-react";

export default function SessionControlPanel({
    onOpenSession,
    onOpenDuration,
}: {
    onOpenSession: () => void;
    onOpenDuration: () => void;
}) {
    return (
        <aside className="lg:self-start">
            <div className="bg-pink-300/80 backdrop-blur-md rounded-3xl p-3 shadow-lg border border-white/70">
                <div className="grid grid-cols-2 lg:grid-cols-1 gap-3">
                    <button
                        type="button"
                        onClick={onOpenSession}
                        className="flex lg:flex-col items-center justify-center gap-2 rounded-2xl bg-pink-100 hover:bg-white min-h-16 lg:h-20 p-3 text-pink-700 shadow-sm transition"
                    >
                        <Image size={28} />
                        <span className="font-bold text-xs">Sesi</span>
                    </button>

                    <button
                        type="button"
                        onClick={onOpenDuration}
                        className="flex lg:flex-col items-center justify-center gap-2 rounded-2xl bg-pink-100 hover:bg-white min-h-16 lg:h-20 p-3 text-pink-700 shadow-sm transition"
                    >
                        <Timer size={28} />
                        <span className="font-bold text-xs">Durasi</span>
                    </button>
                </div>
            </div>
        </aside>
    );
}