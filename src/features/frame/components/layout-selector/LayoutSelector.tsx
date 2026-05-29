import { Check, ChevronDown } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

import {
    getLayoutById,
    getLayoutOptionsByPhotoCount,
} from "../../constants/layoutOptions";

type LayoutSelectorProps = {
    photoCount: number;
    selectedLayoutId: string;
    onSelectLayout: (layoutId: string) => void;
};

export default function LayoutSelector({
    photoCount,
    selectedLayoutId,
    onSelectLayout,
}: LayoutSelectorProps) {
    const [isOpen, setIsOpen] = useState(false);
    const comboboxRef = useRef<HTMLDivElement | null>(null);

    const layoutOptions = useMemo(() => {
        return getLayoutOptionsByPhotoCount(photoCount);
    }, [photoCount]);

    const selectedLayout = useMemo(() => {
        return getLayoutById(selectedLayoutId) ?? layoutOptions[0];
    }, [selectedLayoutId, layoutOptions]);

    function handleSelectLayout(layoutId: string) {
        onSelectLayout(layoutId);
        setIsOpen(false);
    }

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (!comboboxRef.current) return;

            const target = event.target as Node;

            if (!comboboxRef.current.contains(target)) {
                setIsOpen(false);
            }
        }

        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    if (!selectedLayout) {
        return (
            <div className="w-full rounded-2xl border border-red-100 bg-red-50 px-4 py-3 text-sm font-bold text-red-600">
                Layout tidak tersedia.
            </div>
        );
    }

    return (
        <div ref={comboboxRef} className="relative w-full">
            <button
                type="button"
                onClick={() => setIsOpen((current) => !current)}
                className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm hover:bg-pink-50 transition"
            >
                <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3 min-w-0">
                        <div className="w-16 h-12 rounded-xl bg-pink-50 border border-pink-100 overflow-hidden shrink-0">
                            <img
                                src={selectedLayout.thumbnail}
                                alt={selectedLayout.name}
                                className="w-full h-full object-contain"
                            />
                        </div>

                        <div className="text-left min-w-0">
                            <p className="text-sm font-black text-slate-900 truncate">
                                {selectedLayout.name}
                            </p>

                            <p className="text-xs text-slate-500 truncate">
                                {selectedLayout.description}
                            </p>
                        </div>
                    </div>

                    <ChevronDown
                        size={20}
                        className={[
                            "text-slate-500 shrink-0 transition",
                            isOpen ? "rotate-180" : "",
                        ].join(" ")}
                    />
                </div>
            </button>

            {isOpen && (
                <div className="absolute z-40 mt-3 w-full rounded-3xl border border-pink-100 bg-white p-2 shadow-xl">
                    <div className="max-h-80 overflow-y-auto space-y-2">
                        {layoutOptions.map((layout) => {
                            const isSelected = layout.id === selectedLayout.id;

                            return (
                                <button
                                    key={layout.id}
                                    type="button"
                                    onClick={() => handleSelectLayout(layout.id)}
                                    className={[
                                        "w-full rounded-2xl p-3 text-left transition border",
                                        isSelected
                                            ? "bg-pink-100 border-pink-200"
                                            : "bg-white border-transparent hover:bg-pink-50 hover:border-pink-100",
                                    ].join(" ")}
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="w-20 h-14 rounded-xl bg-pink-50 border border-pink-100 overflow-hidden shrink-0">
                                            <img
                                                src={layout.thumbnail}
                                                alt={layout.name}
                                                className="w-full h-full object-contain"
                                            />
                                        </div>

                                        <div className="min-w-0 flex-1">
                                            <p className="text-sm font-black text-slate-900">
                                                {layout.name}
                                            </p>

                                            <p className="text-xs text-slate-500 mt-1">
                                                {layout.description}
                                            </p>
                                        </div>

                                        {isSelected && (
                                            <div className="w-8 h-8 rounded-full bg-pink-600 text-white flex items-center justify-center shrink-0">
                                                <Check size={16} />
                                            </div>
                                        )}
                                    </div>
                                </button>
                            );
                        })}
                    </div>
                </div>
            )}
        </div>
    );
}