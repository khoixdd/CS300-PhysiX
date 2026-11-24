import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';

export type LabelTone = 'default' | 'muted' | 'accent';

const FONT = '600 24px "Segoe UI", Tahoma, Arial, sans-serif';

/**
 * Camera-facing apparatus label with a constant on-screen size.
 * `height` is angular (world units per metre of camera distance; 0.03 ≈ 30 px
 * on an 840 px-tall canvas at 42° FOV). An optional `offset` [right, up] in
 * the same angular units keeps a constant on-screen gap from `position`.
 */
export default function LabelSprite({
    text,
    position,
    tone = 'default',
    height = 0.03,
    offset,
}: {
    text: string;
    position?: [number, number, number];
    tone?: LabelTone;
    height?: number;
    offset?: [number, number];
}) {
    const texture = useMemo(() => {
        const canvas = document.createElement('canvas');
        const context = canvas.getContext('2d');
        if (!context) return new THREE.CanvasTexture(canvas);
        const pixelRatio = 2;
        const pixelHeight = 72;
        context.font = FONT;
        const width = Math.ceil(context.measureText(text).width + 32);
        canvas.width = width * pixelRatio;
        canvas.height = pixelHeight * pixelRatio;
        const scaled = canvas.getContext('2d')!;
        scaled.scale(pixelRatio, pixelRatio);
        scaled.font = FONT;
        scaled.textBaseline = 'middle';
        scaled.shadowColor = 'rgba(28, 42, 62, 0.12)';
        scaled.shadowBlur = 8;
        scaled.shadowOffsetY = 2;
        scaled.fillStyle = 'rgba(255,255,255,0.97)';
        scaled.beginPath();
        scaled.roundRect(1, 1, width - 2, pixelHeight - 2, 9);
        scaled.fill();
        scaled.shadowColor = 'transparent';
        scaled.lineWidth = 1;
        scaled.strokeStyle = tone === 'accent' ? '#cbdcff' : '#e5eaf0';
        scaled.stroke();
        scaled.fillStyle = tone === 'accent' ? '#275bd4' : tone === 'muted' ? '#8492a4' : '#526176';
        scaled.fillText(text, 16, pixelHeight / 2 + 1);
        const map = new THREE.CanvasTexture(canvas);
        map.colorSpace = THREE.SRGBColorSpace;
        map.anisotropy = 4;
        return map;
    }, [text, tone]);

    useEffect(() => () => texture.dispose(), [texture]);
    const aspect = texture.image.width / Math.max(1, texture.image.height);
    const sprite = useRef<THREE.Sprite>(null);
    const axes = useMemo(() => ({ right: new THREE.Vector3(), up: new THREE.Vector3() }), []);

    useFrame(({ camera }) => {
        if (!offset || !position || !sprite.current) return;
        const [x, y, z] = position;
        const distance = Math.hypot(
            camera.position.x - x,
            camera.position.y - y,
            camera.position.z - z,
        );
        axes.right.set(1, 0, 0).applyQuaternion(camera.quaternion);
        axes.up.set(0, 1, 0).applyQuaternion(camera.quaternion);
        sprite.current.position
            .set(x, y, z)
            .addScaledVector(axes.right, offset[0] * distance)
            .addScaledVector(axes.up, offset[1] * distance);
    });

    return (
        <sprite
            ref={sprite}
            position={offset ? undefined : position}
            scale={[height * aspect, height, 1]}
            renderOrder={10}
        >
            <spriteMaterial
                attach="material"
                map={texture}
                transparent
                depthTest={false}
                sizeAttenuation={false}
                toneMapped={false}
            />
        </sprite>
    );
}
