import { Sparkles } from "lucide-react";
import { getThemeOptionsByLayoutId } from "../../constants/themeOptions";
import { useMemo } from "react";

type ThemeSelectorProps = {
    layoutId: string;
    selectedThemeId: string | null;
    onSelectTheme: (themeId: string | null) => void;
};

export default function ThemeSelector({
    layoutId,
    selectedThemeId,
    onSelectTheme,
}: ThemeSelectorProps) {
    const themeOptions = useMemo(() => getThemeOptionsByLayoutId(layoutId), [
        layoutId,
    ]);
    return (
        <div className="rounded-[28px] bg-white/80 border border-pink-100 shadow-sm p-5 sm:p-6">
            <div className="flex items-center gap-2 mb-5">
                <Sparkles size={20} className="text-pink-600" />
                <h2 className="text-lg font-black">
                    Tema
                </h2>
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 xl:grid-cols-7 gap-4">
                <button
                    type="button"
                    onClick={() => onSelectTheme(null)}
                    className={[
                        "aspect-square rounded-2xl bg-zinc-100 border flex items-center justify-center text-2xl sm:text-3xl font-black shadow-sm hover:bg-pink-50 hover:border-pink-300 transition",
                        selectedThemeId === null
                            ? "border-pink-500 ring-2 ring-pink-200"
                            : "border-zinc-200",
                    ].join(" ")}
                >
                    <span>🚫</span>
                </button>
                {themeOptions.map((item) => (
                    <button
                        key={item.id}
                        type="button"
                        onClick={() => onSelectTheme(item.id)}
                        className={[
                            "aspect-square rounded-2xl bg-zinc-100 border flex items-center justify-center text-2xl sm:text-3xl font-black shadow-sm hover:bg-pink-50 hover:border-pink-300 transition",
                            item.id === selectedThemeId
                                ? "border-pink-500 ring-2 ring-pink-200"
                                : "border-zinc-200",
                        ].join(" ")}
                    >
                        <span>{item.thumbnail}</span>
                    </button>
                ))}
            </div>
        </div>
    );
}