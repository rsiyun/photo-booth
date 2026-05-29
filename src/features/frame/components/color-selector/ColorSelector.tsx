import { useRef, useState } from "react";
import { Palette, Sparkles } from "lucide-react";

import { FRAME_COLOR_OPTIONS } from "../../constants/colorOptions";
import type { FrameColorOption } from "../../constants/colorOptions";

type ColorSelectorProps = {
    selectedFrameColor: string;
    onSelectFrameColor: (color: string) => void;
};

export default function ColorSelector({
    selectedFrameColor,
    onSelectFrameColor,
}: ColorSelectorProps) {
    const colorInputRef = useRef<HTMLInputElement | null>(null);
    const [customColor, setCustomColor] = useState("#F472B6");

    function handleSelectColor(option: FrameColorOption) {
        if (option.type === "picker") {
            colorInputRef.current?.click();
            return;
        }

        onSelectFrameColor(option.color);
    }

    function handleCustomColorChange(event: React.ChangeEvent<HTMLInputElement>) {
        const color = event.target.value;

        setCustomColor(color);
        onSelectFrameColor(color);
    }
    return (
        <div className="mb-8 rounded-[28px] bg-white/80 border border-pink-100 shadow-sm p-5 sm:p-6">
            <div className="flex items-center gap-2 mb-5">
                <Sparkles size={20} className="text-pink-600" />
                <h2 className="text-lg font-black">
                    Warna
                </h2>
            </div>

            <input
                ref={colorInputRef}
                type="color"
                value={customColor}
                onChange={handleCustomColorChange}
                className="sr-only"
                aria-label="Pilih warna custom"
            />

            <div className="flex flex-wrap gap-4">
                {FRAME_COLOR_OPTIONS.map((option) => {
                    const isPicker = option.type === "picker";
                    const isSelected =
                        !isPicker && selectedFrameColor.toLowerCase() === option.color.toLowerCase();

                    return (
                        <button
                            key={option.id}
                            type="button"
                            onClick={() => handleSelectColor(option)}
                            title={option.label}
                            className={[
                                "relative w-12 h-12 rounded-full border shadow-sm transition hover:scale-105 flex items-center justify-center",
                                isSelected
                                    ? "border-pink-500 ring-4 ring-pink-200"
                                    : "border-white",
                            ].join(" ")}
                            style={
                                isPicker
                                    ? { background: option.color }
                                    : { backgroundColor: option.color }
                            }
                        >
                            {isPicker && (
                                <span className="w-7 h-7 rounded-full bg-white/90 text-pink-700 flex items-center justify-center shadow-sm">
                                    <Palette size={16} />
                                </span>
                            )}

                            <span className="sr-only">{option.label}</span>
                        </button>
                    );
                })}

                <div
                    className="w-12 h-12 rounded-full border-4 border-white shadow-sm ring-2 ring-slate-200"
                    title="Warna custom terpilih"
                    style={{ backgroundColor: customColor }}
                />
            </div>

            <p className="mt-4 text-xs font-bold text-slate-500">
                Warna aktif:{" "}
                <span className="text-pink-700">{selectedFrameColor}</span>
            </p>
        </div>
    );
}