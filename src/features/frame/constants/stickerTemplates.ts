export type StickerTemplate = {
    id: string;
    name: string;
    image: string;
    thumbnail: string;
    x: number;
    y: number;
    width: number;
    height: number;
    rotation: number;
    compatibleFrameIds: string[];
    draggable: boolean;
};

export const STICKER_TEMPLATES: StickerTemplate[] = [
    {
        id: "no-sticker",
        name: "Tanpa Stiker",
        image: "",
        thumbnail: "",
        x: 0,
        y: 0,
        width: 0,
        height: 0,
        rotation: 0,
        compatibleFrameIds: ["pink-classic-2", "pink-grid-4"],
        draggable: false,
    },
    {
        id: "love-pink",
        name: "Love Pink",
        image: "/stickers/love-pink.png",
        thumbnail: "/stickers/love-pink-thumb.png",
        x: 820,
        y: 1450,
        width: 220,
        height: 220,
        rotation: 0,
        compatibleFrameIds: ["pink-classic-2", "pink-grid-4"],
        draggable: true,
    },
    {
        id: "star-cute",
        name: "Star Cute",
        image: "/stickers/star-cute.png",
        thumbnail: "/stickers/star-cute-thumb.png",
        x: 110,
        y: 1420,
        width: 200,
        height: 200,
        rotation: -8,
        compatibleFrameIds: ["pink-grid-4"],
        draggable: true,
    },
];