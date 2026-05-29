import heartSticker from "../../../assets/stickers/heart.png";
import sparkleSticker from "../../../assets/stickers/sparkle.png";
import starSticker from "../../../assets/stickers/star.png";
import flowerSticker from "../../../assets/stickers/flower.png";
import ribbonSticker from "../../../assets/stickers/ribbon.png";

export type LayoutId =
    | "two-horizontal"
    | "two-vertical"
    | "four-grid"
    | "four-vertical";

export type ThemeSticker = {
    id: string;
    src: string;
    x: number;
    y: number;
    width: number;
    height: number;
    rotation?: number;
    opacity?: number;
    zIndex?: number;
};

export type FrameThemeOption = {
    id: string;
    layoutId: LayoutId;
    name: string;
    description: string;
    thumbnail: string;
    stickers: ThemeSticker[];
    footer?: {
        text?: string;
        y?: number;
        fontSize?: number;
        fontColor?: string;
        fontStyle?: string;
    };
};

export const FRAME_THEME_OPTIONS: FrameThemeOption[] = [
    {
        id: "cute-heart-two-horizontal",
        layoutId: "two-horizontal",
        name: "Cute Heart",
        description: "Tema hati lucu untuk 2 foto horizontal.",
        thumbnail: "💗",
        stickers: [
            {
                id: "heart-top-left",
                src: heartSticker,
                x: 25,
                y: 25,
                width: 100,
                height: 100,
                rotation: -12,
                opacity: 1,
                zIndex: 10,
            },
            {
                id: "heart-top-right",
                src: heartSticker,
                x: 1075,
                y: 25,
                width: 95,
                height: 95,
                rotation: 14,
                opacity: 1,
                zIndex: 10,
            },
            {
                id: "sparkle-bottom-left",
                src: sparkleSticker,
                x: 150,
                y: 760,
                width: 85,
                height: 85,
                rotation: -8,
                opacity: 1,
                zIndex: 10,
            },
            {
                id: "sparkle-bottom-right",
                src: sparkleSticker,
                x: 965,
                y: 760,
                width: 85,
                height: 85,
                rotation: 8,
                opacity: 1,
                zIndex: 10,
            },
        ],
        footer: {
            text: "kaestetic Photo Booth",
            fontSize: 36,
            fontStyle: "bold",
        },
    },
    {
        id: "star-sparkle-two-horizontal",
        layoutId: "two-horizontal",
        name: "Star Sparkle",
        description: "Tema bintang dan kilau untuk 2 foto horizontal.",
        thumbnail: "🌟",
        stickers: [
            {
                id: "star-left",
                src: starSticker,
                x: 35,
                y: 365,
                width: 90,
                height: 90,
                rotation: -10,
                opacity: 1,
                zIndex: 10,
            },
            {
                id: "star-right",
                src: starSticker,
                x: 1075,
                y: 365,
                width: 90,
                height: 90,
                rotation: 10,
                opacity: 1,
                zIndex: 10,
            },
            {
                id: "ribbon-bottom",
                src: ribbonSticker,
                x: 200,
                y: 700,
                width: 150,
                height: 200,
                rotation: 0,
                opacity: 1,
                zIndex: 10,
            },
        ],
        footer: {
            text: "kaestetic Photo Booth",
            fontSize: 36,
            fontStyle: "bold",
        },
    },
    {
        id: "cute-heart-two-vertical",
        layoutId: "two-vertical",
        name: "Cute Heart",
        description: "Tema hati lucu untuk 2 foto vertikal.",
        thumbnail: "💗",
        stickers: [
            {
                id: "heart-top-left",
                src: heartSticker,
                x: 25,
                y: 25,
                width: 85,
                height: 85,
                rotation: -12,
                opacity: 1,
                zIndex: 10,
            },
            {
                id: "heart-top-right",
                src: heartSticker,
                x: 630,
                y: 25,
                width: 85,
                height: 85,
                rotation: 12,
                opacity: 1,
                zIndex: 10,
            },
            {
                id: "sparkle-center-left",
                src: sparkleSticker,
                x: 20,
                y: 785,
                width: 75,
                height: 75,
                rotation: -8,
                opacity: 1,
                zIndex: 10,
            },
            {
                id: "sparkle-center-right",
                src: sparkleSticker,
                x: 645,
                y: 785,
                width: 75,
                height: 75,
                rotation: 8,
                opacity: 1,
                zIndex: 10,
            },
        ],
        footer: {
            text: "kaestetic Photo Booth",
            fontSize: 34,
            fontStyle: "bold",
        },
    },
    {
        id: "soft-flower-two-vertical",
        layoutId: "two-vertical",
        name: "Soft Flower",
        description: "Tema bunga lembut untuk 2 foto vertikal.",
        thumbnail: "💐",
        stickers: [
            {
                id: "flower-top",
                src: flowerSticker,
                x: 300,
                y: 20,
                width: 130,
                height: 130,
                rotation: 0,
                opacity: 1,
                zIndex: 10,
            },
            {
                id: "flower-bottom-left",
                src: flowerSticker,
                x: 35,
                y: 1540,
                width: 90,
                height: 90,
                rotation: -10,
                opacity: 1,
                zIndex: 10,
            },
            {
                id: "flower-bottom-right",
                src: flowerSticker,
                x: 615,
                y: 1540,
                width: 90,
                height: 90,
                rotation: 10,
                opacity: 1,
                zIndex: 10,
            },
        ],
        footer: {
            text: "kaestetic Photo Booth",
            fontSize: 34,
            fontStyle: "bold",
        },
    },
    {
        id: "cute-heart-four-grid",
        layoutId: "four-grid",
        name: "Cute Heart",
        description: "Tema hati lucu untuk 4 foto grid.",
        thumbnail: "💗",
        stickers: [
            {
                id: "heart-top-left",
                src: heartSticker,
                x: 20,
                y: 25,
                width: 95,
                height: 95,
                rotation: -12,
                opacity: 1,
                zIndex: 10,
            },
            {
                id: "heart-top-right",
                src: heartSticker,
                x: 1085,
                y: 25,
                width: 95,
                height: 95,
                rotation: 12,
                opacity: 1,
                zIndex: 10,
            },
            {
                id: "sparkle-middle",
                src: sparkleSticker,
                x: 540,
                y: 760,
                width: 120,
                height: 120,
                rotation: 0,
                opacity: 1,
                zIndex: 10,
            },
            {
                id: "heart-bottom-left",
                src: heartSticker,
                x: 30,
                y: 1510,
                width: 90,
                height: 90,
                rotation: -8,
                opacity: 1,
                zIndex: 10,
            },
            {
                id: "heart-bottom-right",
                src: heartSticker,
                x: 1080,
                y: 1510,
                width: 90,
                height: 90,
                rotation: 8,
                opacity: 1,
                zIndex: 10,
            },
        ],
        footer: {
            text: "kaestetic Photo Booth",
            fontSize: 38,
            fontStyle: "bold",
        },
    },
    {
        id: "star-sparkle-four-grid",
        layoutId: "four-grid",
        name: "Star Sparkle",
        description: "Tema bintang untuk 4 foto grid.",
        thumbnail: "🌟",
        stickers: [
            {
                id: "ribbon-top",
                src: ribbonSticker,
                x: 470,
                y: 20,
                width: 260,
                height: 110,
                rotation: 0,
                opacity: 1,
                zIndex: 10,
            },
            {
                id: "star-left-center",
                src: starSticker,
                x: 25,
                y: 790,
                width: 90,
                height: 90,
                rotation: -10,
                opacity: 1,
                zIndex: 10,
            },
            {
                id: "star-right-center",
                src: starSticker,
                x: 1085,
                y: 790,
                width: 90,
                height: 90,
                rotation: 10,
                opacity: 1,
                zIndex: 10,
            },
            {
                id: "sparkle-footer-left",
                src: sparkleSticker,
                x: 210,
                y: 1590,
                width: 80,
                height: 80,
                rotation: -8,
                opacity: 1,
                zIndex: 10,
            },
            {
                id: "sparkle-footer-right",
                src: sparkleSticker,
                x: 910,
                y: 1590,
                width: 80,
                height: 80,
                rotation: 8,
                opacity: 1,
                zIndex: 10,
            },
        ],
        footer: {
            text: "kaestetic Photo Booth",
            fontSize: 38,
            fontStyle: "bold",
        },
    },
    {
        id: "cute-heart-four-vertical",
        layoutId: "four-vertical",
        name: "Cute Heart",
        description: "Tema hati lucu untuk 4 foto vertikal.",
        thumbnail: "💗",
        stickers: [
            {
                id: "heart-top-left",
                src: heartSticker,
                x: 25,
                y: 25,
                width: 75,
                height: 75,
                rotation: -10,
                opacity: 1,
                zIndex: 10,
            },
            {
                id: "heart-top-right",
                src: heartSticker,
                x: 500,
                y: 25,
                width: 75,
                height: 75,
                rotation: 10,
                opacity: 1,
                zIndex: 10,
            },
            {
                id: "sparkle-gap-1",
                src: sparkleSticker,
                x: 260,
                y: 630,
                width: 80,
                height: 80,
                rotation: 0,
                opacity: 1,
                zIndex: 10,
            },
            {
                id: "sparkle-gap-2",
                src: sparkleSticker,
                x: 260,
                y: 1230,
                width: 80,
                height: 80,
                rotation: 0,
                opacity: 1,
                zIndex: 10,
            },
            {
                id: "sparkle-gap-3",
                src: sparkleSticker,
                x: 260,
                y: 1830,
                width: 80,
                height: 80,
                rotation: 0,
                opacity: 1,
                zIndex: 10,
            },
        ],
        footer: {
            text: "kaestetic Photo Booth",
            fontSize: 28,
            fontStyle: "bold",
        },
    },
    {
        id: "soft-flower-four-vertical",
        layoutId: "four-vertical",
        name: "Soft Flower",
        description: "Tema bunga lembut untuk 4 foto vertikal.",
        thumbnail: "💐",
        stickers: [
            {
                id: "flower-top",
                src: flowerSticker,
                x: 240,
                y: 15,
                width: 120,
                height: 120,
                rotation: 0,
                opacity: 1,
                zIndex: 10,
            },
            {
                id: "flower-gap-1",
                src: flowerSticker,
                x: 35,
                y: 630,
                width: 70,
                height: 70,
                rotation: -8,
                opacity: 1,
                zIndex: 10,
            },
            {
                id: "flower-gap-2",
                src: flowerSticker,
                x: 495,
                y: 1230,
                width: 70,
                height: 70,
                rotation: 8,
                opacity: 1,
                zIndex: 10,
            },
            {
                id: "flower-bottom",
                src: flowerSticker,
                x: 240,
                y: 2440,
                width: 110,
                height: 110,
                rotation: 0,
                opacity: 1,
                zIndex: 10,
            },
        ],
        footer: {
            text: "kaestetic Photo Booth",
            fontSize: 28,
            fontStyle: "bold",
        },
    },
];

export function getThemeOptionsByLayoutId(layoutId: string) {
    return FRAME_THEME_OPTIONS.filter((theme) => theme.layoutId === layoutId);
}

export function getDefaultThemeByLayoutId(layoutId: string) {
    return FRAME_THEME_OPTIONS.find((theme) => theme.layoutId === layoutId);
}

export function getThemeById(themeId: string | null): FrameThemeOption | null {
    if (!themeId) return null;
    return FRAME_THEME_OPTIONS.find((theme) => theme.id === themeId) ?? null;
}