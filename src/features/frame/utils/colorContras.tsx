type RGBColor = {
    r: number;
    g: number;
    b: number;
};

function normalizeHex(hex: string) {
    const cleanHex = hex.replace("#", "").trim();

    if (cleanHex.length === 3) {
        return cleanHex
            .split("")
            .map((char) => char + char)
            .join("");
    }

    return cleanHex;
}

function hexToRgb(hex: string): RGBColor | null {
    const normalizedHex = normalizeHex(hex);

    if (!/^[0-9A-Fa-f]{6}$/.test(normalizedHex)) {
        return null;
    }

    return {
        r: parseInt(normalizedHex.slice(0, 2), 16),
        g: parseInt(normalizedHex.slice(2, 4), 16),
        b: parseInt(normalizedHex.slice(4, 6), 16),
    };
}

function getRelativeLuminance({ r, g, b }: RGBColor) {
    const [red, green, blue] = [r, g, b].map((value) => {
        const channel = value / 255;

        return channel <= 0.03928
            ? channel / 12.92
            : Math.pow((channel + 0.055) / 1.055, 2.4);
    });

    return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

export function getReadableTextColor(
    backgroundColor: string,
    lightColor = "#FFFFFF",
    darkColor = "#111827"
) {
    const rgb = hexToRgb(backgroundColor);

    if (!rgb) {
        return darkColor;
    }

    const luminance = getRelativeLuminance(rgb);

    return luminance < 0.45 ? lightColor : darkColor;
}