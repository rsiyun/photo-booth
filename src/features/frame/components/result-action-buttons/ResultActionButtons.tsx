import { Download, RotateCcw } from "lucide-react";

type ResultActionButtonsProps = {
    onRepeat?: () => void;
    onDownloadJpg: () => void;
};

export default function ResultActionButtons({
    onRepeat,
    onDownloadJpg,
}: ResultActionButtonsProps) {
    return (
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
                type="button"
                onClick={onRepeat}
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white border border-slate-200 px-4 py-3 text-sm font-bold shadow-sm hover:bg-slate-50 transition"
            >
                <RotateCcw size={18} />
                Ulangi
            </button>

            <button
                type="button"
                onClick={onDownloadJpg}
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-pink-600 text-white px-4 py-3 text-sm font-bold shadow-sm hover:bg-pink-700 transition"
            >
                <Download size={18} />
                JPG
            </button>
        </div>
    );
}