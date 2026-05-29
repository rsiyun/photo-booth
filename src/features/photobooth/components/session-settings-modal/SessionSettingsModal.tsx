import { X, Check } from "lucide-react";
import { PHOTO_SESSION_OPTIONS } from "../../constants/photoBoothOptions";

export default function SessionSettingsModal({
    selectedPhotoCount,
    onSelectPhotoCount,
    onClose
}: {
    selectedPhotoCount: number;
    onSelectPhotoCount: (photoCount: number) => void;
    onClose: () => void;
}) {

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm px-4">
            <div className="w-full max-w-md rounded-[32px] bg-white border border-pink-100 p-5 sm:p-6 shadow-2xl">
                <div className="flex items-start justify-between gap-4 mb-6">
                    <div>
                        <h2 className="text-xl font-black text-slate-900">
                            Pilih Sesi Foto
                        </h2>
                        <p className="text-sm text-slate-500 mt-1">
                            Tentukan jumlah foto yang ingin diambil.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        className="w-10 h-10 rounded-full bg-pink-50 text-pink-700 flex items-center justify-center hover:bg-pink-100 transition shrink-0"
                    >
                        <X size={20} />
                    </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {PHOTO_SESSION_OPTIONS.map((option) => {
                        const isSelected = option.value === selectedPhotoCount;

                        return (
                            <button
                                key={option.value}
                                type="button"
                                onClick={() => onSelectPhotoCount(option.value)}
                                className={
                                    isSelected
                                        ? "rounded-3xl bg-pink-600 text-white p-5 text-left shadow-lg shadow-pink-200"
                                        : "rounded-3xl bg-pink-50 border border-pink-100 text-pink-700 p-5 text-left hover:bg-pink-100 transition"
                                }
                            >
                                {isSelected && (
                                    <div className="w-10 h-10 rounded-2xl bg-white/20 flex items-center justify-center mb-4">
                                        <Check size={20} />
                                    </div>
                                )}

                                <p className="text-4xl font-black">{option.value}</p>
                                <p className="font-bold mt-1">Foto</p>
                                <p
                                    className={
                                        isSelected
                                            ? "text-xs text-white/70 mt-2"
                                            : "text-xs text-pink-400 mt-2"
                                    }
                                >
                                    {option.description}
                                </p>
                            </button>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}