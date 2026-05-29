import twoHorizontalThumbnail from "../../../assets/frames/2_horizontal.png";
import twoVerticalThumbnail from "../../../assets/frames/2_ vertical.png";
import fourGridThumbnail from "../../../assets/frames/4_grid.png";
import fourVerticalThumbnail from "../../../assets/frames/4_vertical.png";

export type LayoutPhotoSlot = {
    id: string;
    photoIndex: number;
    x: number;
    y: number;
    width: number;
    height: number;
    cornerRadius: number;
};

export type LayoutOption = {
    id: string;
    name: string;
    description: string;
    thumbnail: string;
    photoCount: 2 | 4;
    canvas: {
        width: number;
        height: number;
    };
    frame: {
        backgroundColor: string;
        padding: number;
        cornerRadius: number;
    };
    photoSlots: LayoutPhotoSlot[];
    footer: {
        text: string;
        y: number;
        fontSize: number;
        fontColor: string;
    };
};

export const LAYOUT_OPTIONS: LayoutOption[] = [
    {
        id: "two-horizontal",
        name: "2 Foto Horizontal",
        description: "Dua foto sejajar kiri dan kanan.",
        thumbnail: twoHorizontalThumbnail,
        photoCount: 2,
        canvas: {
            width: 1200,
            height: 900,
        },
        frame: {
            backgroundColor: "#FFFFFF",
            padding: 70,
            cornerRadius: 0,
        },
        photoSlots: [
            {
                id: "photo-1",
                photoIndex: 0,
                x: 70,
                y: 70,
                width: 500,
                height: 667,
                cornerRadius: 0,
            },
            {
                id: "photo-2",
                photoIndex: 1,
                x: 630,
                y: 70,
                width: 500,
                height: 667,
                cornerRadius: 0,
            },
        ],
        footer: {
            text: "kaestetic Photo Booth",
            y: 790,
            fontSize: 36,
            fontColor: "#111827",
        },
    },
    {
        id: "two-vertical",
        name: "2 Foto Vertikal",
        description: "Dua foto disusun dari atas ke bawah.",
        thumbnail: twoVerticalThumbnail,
        photoCount: 2,
        canvas: {
            width: 740,
            height: 1700,
        },
        frame: {
            backgroundColor: "#FFFFFF",
            padding: 70,
            cornerRadius: 0,
        },
        photoSlots: [
            {
                id: "photo-1",
                photoIndex: 0,
                x: 70,
                y: 90,
                width: 600,
                height: 700,
                cornerRadius: 0,
            },
            {
                id: "photo-2",
                photoIndex: 1,
                x: 70,
                y: 830,
                width: 600,
                height: 700,
                cornerRadius: 0,
            },
        ],
        footer: {
            text: "kaestetic Photo Booth",
            y: 1600,
            fontSize: 34,
            fontColor: "#111827",
        },
    },
    {
        id: "four-grid",
        name: "4 Foto Grid",
        description: "Empat foto dalam susunan 2 x 2.",
        thumbnail: fourGridThumbnail,
        photoCount: 4,
        canvas: {
            width: 1200,
            height: 1800,
        },
        frame: {
            backgroundColor: "#FFFFFF",
            padding: 70,
            cornerRadius: 0,
        },
        photoSlots: [
            {
                id: "photo-1",
                photoIndex: 0,
                x: 70,
                y: 90,
                width: 500,
                height: 667,
                cornerRadius: 0,
            },
            {
                id: "photo-2",
                photoIndex: 1,
                x: 630,
                y: 90,
                width: 500,
                height: 667,
                cornerRadius: 0,
            },
            {
                id: "photo-3",
                photoIndex: 2,
                x: 70,
                y: 810,
                width: 500,
                height: 667,
                cornerRadius: 0,
            },
            {
                id: "photo-4",
                photoIndex: 3,
                x: 630,
                y: 810,
                width: 500,
                height: 667,
                cornerRadius: 0,
            },
        ],
        footer: {
            text: "kaestetic Photo Booth",
            y: 1600,
            fontSize: 38,
            fontColor: "#111827",
        },
    },
    {
        id: "four-vertical",
        name: "4 Foto Vertikal",
        description: "Empat foto disusun dalam bentuk strip vertikal.",
        thumbnail: fourVerticalThumbnail,
        photoCount: 4,
        canvas: {
            width: 600,
            height: 2600,
        },
        frame: {
            backgroundColor: "#FFFFFF",
            padding: 40,
            cornerRadius: 0,
        },
        photoSlots: [
            {
                id: "photo-1",
                photoIndex: 0,
                x: 90,
                y: 70,
                width: 420,
                height: 560,
                cornerRadius: 0,
            },
            {
                id: "photo-2",
                photoIndex: 1,
                x: 90,
                y: 670,
                width: 420,
                height: 560,
                cornerRadius: 0,
            },
            {
                id: "photo-3",
                photoIndex: 2,
                x: 90,
                y: 1270,
                width: 420,
                height: 560,
                cornerRadius: 0,
            },
            {
                id: "photo-4",
                photoIndex: 3,
                x: 90,
                y: 1870,
                width: 420,
                height: 560,
                cornerRadius: 0,
            },
        ],
        footer: {
            text: "kaestetic Photo Booth",
            y: 2470,
            fontSize: 28,
            fontColor: "#111827",
        },
    }
];

export function getLayoutOptionsByPhotoCount(photoCount: number) {
    return LAYOUT_OPTIONS.filter((layout) => layout.photoCount === photoCount);
}

export function getDefaultLayoutByPhotoCount(photoCount: number) {
    return LAYOUT_OPTIONS.find((layout) => layout.photoCount === photoCount);
}

export function getLayoutById(layoutId: string) {
    return LAYOUT_OPTIONS.find((layout) => layout.id === layoutId);
}