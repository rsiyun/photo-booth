import { forwardRef, useEffect, useImperativeHandle, useMemo, useRef, useState } from "react";
import { Stage, Layer, Rect, Text, Image as KonvaImage } from "react-konva";

import type { PhotoSessionRecord } from "../../../../lib/indexed-db/photoSessionDb";
import type { LayoutOption, LayoutPhotoSlot } from "../../constants/layoutOptions";
import useImage from "use-image";
import { getReadableTextColor } from "../../utils/colorContras";
import type { FrameThemeOption, ThemeSticker } from "../../constants/themeOptions";
import type Konva from "konva";

type FrameCanvasPreviewProps = {
    photoSession: PhotoSessionRecord;
    selectedLayout: LayoutOption;
    selectedFrameColor: string;
    selectedTheme: FrameThemeOption | null;
};

type PhotoSlotImageProps = {
    src: string;
    slot: LayoutPhotoSlot;
};

export type FrameCanvasPreviewHandle = {
    exportJpg: () => string | null;
};

function getCoverCrop(
    imageWidth: number,
    imageHeight: number,
    targetWidth: number,
    targetHeight: number
) {
    const imageRatio = imageWidth / imageHeight;
    const targetRatio = targetWidth / targetHeight;

    if (imageRatio > targetRatio) {
        const cropWidth = imageHeight * targetRatio;
        const cropX = (imageWidth - cropWidth) / 2;

        return {
            x: cropX,
            y: 0,
            width: cropWidth,
            height: imageHeight,
        };
    }

    const cropHeight = imageWidth / targetRatio;
    const cropY = (imageHeight - cropHeight) / 2;

    return {
        x: 0,
        y: cropY,
        width: imageWidth,
        height: cropHeight,
    };
}

function ThemeStickerComponent({ sticker }: { sticker: ThemeSticker }) {
    const [image] = useImage(sticker.src);

    if (!image) return null;

    return (
        <KonvaImage
            image={image}
            x={sticker.x}
            y={sticker.y}
            width={sticker.width}
            height={sticker.height}
            rotation={sticker.rotation ?? 0}
            opacity={sticker.opacity ?? 1}
            listening={false} // supaya stiker tidak menangkap event mouse
        />
    );
}

function PhotoSlotImage({ src, slot }: PhotoSlotImageProps) {
    const [image] = useImage(src);

    const crop = useMemo(() => {
        if (!image) return undefined;

        return getCoverCrop(
            image.width,
            image.height,
            slot.width,
            slot.height
        );
    }, [image, slot.width, slot.height]);

    if (!image) {
        return (
            <Rect
                x={slot.x}
                y={slot.y}
                width={slot.width}
                height={slot.height}
                fill="#FCE7F3"
                stroke="#F9A8D4"
                strokeWidth={2}
                dash={[12, 8]}
                cornerRadius={slot.cornerRadius}
            />
        );
    }

    return (
        <KonvaImage
            image={image}
            x={slot.x}
            y={slot.y}
            width={slot.width}
            height={slot.height}
            crop={crop}
            cornerRadius={slot.cornerRadius}
        />
    );
}

const FrameCanvasPreview = forwardRef<
    FrameCanvasPreviewHandle,
    FrameCanvasPreviewProps
>(function FrameCanvasPreview(
    {
        photoSession,
        selectedLayout,
        selectedFrameColor,
        selectedTheme,
    },
    ref
) {
    const containerRef = useRef<HTMLDivElement | null>(null);
    const stageRef = useRef<Konva.Stage | null>(null);

    const [containerWidth, setContainerWidth] = useState(420);

    const footerTextColor = getReadableTextColor(selectedFrameColor);

    useEffect(() => {
        if (!containerRef.current) return;

        const resizeObserver = new ResizeObserver((entries) => {
            const entry = entries[0];
            setContainerWidth(entry.contentRect.width);
        });

        resizeObserver.observe(containerRef.current);

        return () => {
            resizeObserver.disconnect();
        };
    }, []);

    useImperativeHandle(ref, () => ({
        exportJpg: () => {
            if (!stageRef.current) return null;

            return stageRef.current.toDataURL({
                mimeType: "image/jpeg",
                quality: 0.95,
                pixelRatio: 3,
            });
        },
    }));

    const previewMaxHeight = 760;

    const scale = useMemo(() => {
        const widthScale = containerWidth / selectedLayout.canvas.width;
        const heightScale = previewMaxHeight / selectedLayout.canvas.height;

        return Math.min(widthScale, heightScale, 1);
    }, [
        containerWidth,
        selectedLayout.canvas.width,
        selectedLayout.canvas.height,
    ]);

    const previewWidth = selectedLayout.canvas.width * scale;
    const previewHeight = selectedLayout.canvas.height * scale;

    return (
        <div ref={containerRef} className="w-full flex justify-center">
            <div className="rounded-2xl bg-white shadow-[0_18px_45px_rgba(15,23,42,0.15)] border border-slate-100 overflow-hidden">
                <Stage
                    ref={stageRef}
                    width={previewWidth}
                    height={previewHeight}
                    scaleX={scale}
                    scaleY={scale}
                >
                    <Layer>
                        <Rect
                            x={0}
                            y={0}
                            width={selectedLayout.canvas.width}
                            height={selectedLayout.canvas.height}
                            fill={selectedFrameColor}
                            cornerRadius={selectedLayout.frame.cornerRadius}
                        />

                        {selectedLayout.photoSlots.map((slot) => {
                            const photo = photoSession.photos[slot.photoIndex];

                            if (!photo) {
                                return (
                                    <Rect
                                        key={slot.id}
                                        x={slot.x}
                                        y={slot.y}
                                        width={slot.width}
                                        height={slot.height}
                                        fill="#FCE7F3"
                                        stroke="#F9A8D4"
                                        strokeWidth={2}
                                        dash={[12, 8]}
                                        cornerRadius={slot.cornerRadius}
                                    />
                                );
                            }

                            return (
                                <PhotoSlotImage
                                    key={slot.id}
                                    src={photo.src}
                                    slot={slot}
                                />
                            );
                        })}

                        {selectedTheme?.stickers.map((sticker) => (
                            <ThemeStickerComponent
                                key={sticker.id}
                                sticker={sticker}
                            />
                        ))}

                        <Text
                            text={selectedLayout.footer.text}
                            x={0}
                            y={selectedLayout.footer.y}
                            width={selectedLayout.canvas.width}
                            align="center"
                            fontSize={selectedLayout.footer.fontSize}
                            fontStyle="bold"
                            fill={footerTextColor}
                        />
                    </Layer>
                </Stage>
            </div>
        </div>
    );
});

export default FrameCanvasPreview;