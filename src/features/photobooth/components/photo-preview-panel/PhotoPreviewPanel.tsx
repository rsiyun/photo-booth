type CapturedPhoto = {
    id: string;
    src: string;
};

type PhotoPreviewPanelProps = {
    photoCount: number;
    capturedPhotos: CapturedPhoto[];
    isSessionComplete: boolean;
    isSavingSession: boolean;
    saveSessionError: string;
    onResetPhotos: () => void;
    onGoToResult: () => void;
};
export default function PhotoPreviewPanel({
    photoCount,
    capturedPhotos,
    isSessionComplete,
    isSavingSession,
    saveSessionError,
    onResetPhotos,
    onGoToResult,
}: PhotoPreviewPanelProps) {
    return (
        <aside className="lg:self-start">
            <div className="rounded-[28px] sm:rounded-[30px] bg-white/90 border border-pink-100 backdrop-blur-xl p-4 shadow-lg">
                <div className="flex items-center justify-between gap-3 mb-4">
                    <div>
                        <h2 className="text-sm font-black text-slate-900">
                            Preview Foto
                        </h2>
                        <p className="text-xs text-slate-500 mt-1">
                            Hasil foto sementara
                        </p>
                    </div>

                    <span className="text-xs font-bold text-pink-700 bg-pink-100 px-3 py-1 rounded-full">
                        {capturedPhotos.length}/{photoCount}
                    </span>
                </div>

                <div
                    className={
                        photoCount === 2
                            ? "grid grid-cols-2 lg:grid-cols-1 gap-3"
                            : "grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-3"
                    }
                >
                    {Array.from({ length: photoCount }).map((_, index) => {
                        const photo = capturedPhotos[index];

                        return (
                            <div
                                key={index}
                                className="aspect-[3/4] rounded-2xl bg-pink-50 border border-pink-100 overflow-hidden flex items-center justify-center"
                            >
                                {photo ? (
                                    <img
                                        src={photo.src}
                                        alt={`Foto ${index + 1}`}
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    <span className="text-xs text-pink-300 font-bold">
                                        Foto {index + 1}
                                    </span>
                                )}
                            </div>
                        );
                    })}
                </div>
                {saveSessionError && (
                    <p className="mt-4 text-xs font-bold text-red-600 bg-red-50 border border-red-100 rounded-2xl px-4 py-3">
                        {saveSessionError}
                    </p>
                )}

                {isSessionComplete && (
                    <button
                        type="button"
                        onClick={onGoToResult}
                        disabled={isSavingSession}
                        className="w-full mt-4 py-3 rounded-2xl bg-pink-600 text-white text-sm font-black hover:bg-pink-700 transition disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                        {isSavingSession ? "Menyimpan Foto..." : "Lanjut Pilih Bingkai"}
                    </button>
                )}
                {capturedPhotos.length > 0 && (
                    <button
                        type="button"
                        onClick={onResetPhotos}
                        className="w-full mt-4 py-3 rounded-2xl bg-pink-100 text-pink-700 text-sm font-black hover:bg-pink-200 transition"
                    >
                        Reset Foto
                    </button>
                )}
            </div>
        </aside>
    );
}