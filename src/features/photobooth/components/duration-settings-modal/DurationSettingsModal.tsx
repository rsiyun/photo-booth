import { X } from "lucide-react";
import { TIMER_DURATION_OPTIONS } from "../../constants/photoBoothOptions";

export default function DurationSettingsModal({
    selectedTimerDuration,
    onSelectTimerDuration,
    onClose
}: {
    selectedTimerDuration: number;
    onSelectTimerDuration: (value: number) => void;
    onClose: () => void;
}) {

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm px-4">
            <div className="w-full max-w-md rounded-[32px] bg-white border border-pink-100 p-5 sm:p-6 shadow-2xl">
                <div className="flex items-start justify-between gap-4 mb-6">
                    <div>
                        <h2 className="text-xl font-black text-slate-900">
                            Pilih Durasi Timer
                        </h2>
                        <p className="text-sm text-slate-500 mt-1">
                            Tentukan waktu hitung mundur sebelum foto diambil.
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

                <div className="grid grid-cols-3 gap-3 sm:gap-4">
                    {TIMER_DURATION_OPTIONS.map((option) => {
                        const isSelected = option.value === selectedTimerDuration;

                        return (
                            <button
                                key={option.value}
                                type="button"
                                onClick={() => onSelectTimerDuration(option.value)}
                                className={
                                    isSelected
                                        ? "rounded-3xl bg-pink-600 text-white p-5 text-center shadow-lg shadow-pink-200"
                                        : "rounded-3xl bg-pink-50 border border-pink-100 text-pink-700 p-5 text-center hover:bg-pink-100 transition"
                                }
                            >
                                <p className="text-4xl font-black">{option.value}</p>
                                <p className="text-sm font-bold mt-1">Detik</p>
                            </button>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}