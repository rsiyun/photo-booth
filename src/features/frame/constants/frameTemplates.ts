export type PhotoSlot = {
    id: string;
    x: number;
    y: number;
    width: number;
    height: number;
    radius?: number;
};

export type FrameTemplate = {
    id: string;
    name: string;
    photoCount: 2 | 4;
    canvas: {
        width: number;
        height: number;
    };
    thumbnail: string;
    frameImage: string;
    photoSlots: PhotoSlot[];
};

export const FRAME_TEMPLATES: FrameTemplate[] = [
    {
        id: "pink-classic-2",
        name: "Pink Classic",
        photoCount: 2,
        canvas: {
            width: 1200,
            height: 1800,
        },
        thumbnail: "/frames/pink-classic-2-thumb.png",
        frameImage: "/frames/pink-classic-2.png",
        photoSlots: [
            {
                id: "photo-1",
                x: 120,
                y: 180,
                width: 960,
                height: 650,
                radius: 36,
            },
            {
                id: "photo-2",
                x: 120,
                y: 900,
                width: 960,
                height: 650,
                radius: 36,
            },
        ],
    },
    {
        id: "pink-grid-4",
        name: "Pink Grid",
        photoCount: 4,
        canvas: {
            width: 1200,
            height: 1800,
        },
        thumbnail: "/frames/pink-grid-4-thumb.png",
        frameImage: "/frames/pink-grid-4.png",
        photoSlots: [
            {
                id: "photo-1",
                x: 110,
                y: 160,
                width: 470,
                height: 620,
                radius: 32,
            },
            {
                id: "photo-2",
                x: 620,
                y: 160,
                width: 470,
                height: 620,
                radius: 32,
            },
            {
                id: "photo-3",
                x: 110,
                y: 850,
                width: 470,
                height: 620,
                radius: 32,
            },
            {
                id: "photo-4",
                x: 620,
                y: 850,
                width: 470,
                height: 620,
                radius: 32,
            },
        ],
    },
];