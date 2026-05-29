export type FrameColorOption = {
    id: string;
    label: string;
    color: string;
    type?: "solid" | "picker";
};

export const FRAME_COLOR_OPTIONS: FrameColorOption[] = [
    {
        id: "rainbow",
        label: "Custom Color",
        color:
            "conic-gradient(from 180deg, red, orange, yellow, lime, cyan, blue, violet, red)",
        type: "picker",
    },
    {
        id: "white",
        label: "White",
        color: "#FFFFFF",
        type: "solid",
    },
    {
        id: "black",
        label: "Black",
        color: "#000000",
        type: "solid",
    },
    {
        id: "soft-pink",
        label: "Soft Pink",
        color: "#FCE7F3",
        type: "solid",
    },
    {
        id: "rose",
        label: "Rose",
        color: "#FECDD3",
        type: "solid",
    },
    {
        id: "sky",
        label: "Sky",
        color: "#BAE6FD",
        type: "solid",
    },
    {
        id: "violet",
        label: "Violet",
        color: "#A78BFA",
        type: "solid",
    },
    {
        id: "yellow",
        label: "Yellow",
        color: "#FEF08A",
        type: "solid",
    },
    {
        id: "peach",
        label: "Peach",
        color: "#FED7AA",
        type: "solid",
    },
    {
        id: "green",
        label: "Green",
        color: "#15803D",
        type: "solid",
    },
    {
        id: "gray",
        label: "Gray",
        color: "#A1A1AA",
        type: "solid",
    },
    {
        id: "brown",
        label: "Brown",
        color: "#1A0702",
        type: "solid",
    },
    {
        id: "navy",
        label: "Navy",
        color: "#070B4B",
        type: "solid",
    },
    {
        id: "dark-red",
        label: "Dark Red",
        color: "#7F1D1D",
        type: "solid",
    },
];