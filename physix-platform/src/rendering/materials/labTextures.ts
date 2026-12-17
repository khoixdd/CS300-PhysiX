/**
 * Seeded procedural canvas textures for the laboratory set and apparatus.
 * Everything is generated locally: no remote images or font downloads, and
 * every texture is reproducible for a given seed. Callers own disposal.
 *
 * Static textures are drawn once per page: later calls return a clone that
 * shares the drawn canvas, so revisiting a lab skips the 2D drawing work
 * (SCRUM-33, repeat load). Disposing a clone only releases its GPU copy; the
 * cached canvas stays for the next mount. The live LCD is never cached.
 */
import * as THREE from 'three';

import { METER_SPEC, PSU_SPEC, RESISTOR_SPEC } from '@/rendering/scenes/ohmsLawLabConfig';

const UI_FONT = '"Segoe UI", "Helvetica Neue", Arial, sans-serif';
const MONO_FONT = 'Consolas, "Courier New", monospace';

export function seededRandom(seed: number) {
    let state = seed >>> 0;
    return () => {
        state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
        return state / 4294967296;
    };
}

function canvas2d(width: number, height: number) {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext('2d');
    if (!context) throw new Error('2D canvas unavailable');
    return { canvas, context };
}

function toTexture(
    canvas: HTMLCanvasElement,
    { color = true, anisotropy = 4 }: { color?: boolean; anisotropy?: number } = {},
) {
    const texture = new THREE.CanvasTexture(canvas);
    if (color) texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = anisotropy;
    return texture;
}

const drawn = new Map<string, THREE.Texture>();

function cached<A extends unknown[]>(
    name: string,
    draw: (...args: A) => THREE.CanvasTexture,
): (...args: A) => THREE.CanvasTexture {
    return (...args: A) => {
        const key = `${name}:${JSON.stringify(args)}`;
        let original = drawn.get(key);
        if (!original) {
            original = draw(...args);
            drawn.set(key, original);
        }
        return original.clone() as THREE.CanvasTexture;
    };
}

/** Laminated oak bench top covering the whole slab (UV 0..1 across width/depth). */
function drawWoodTexture(seed: number, planks = 5) {
    const width = 2048;
    const height = 1024;
    const { canvas, context } = canvas2d(width, height);
    const random = seededRandom(seed);
    const plankHeight = height / planks;
    for (let plank = 0; plank < planks; plank++) {
        const tone = 0.92 + random() * 0.14;
        const r = Math.round(196 * tone);
        const g = Math.round(152 * tone);
        const b = Math.round(104 * tone);
        context.fillStyle = `rgb(${r},${g},${b})`;
        context.fillRect(0, plank * plankHeight, width, plankHeight);
        const offset = random() * 1000;
        for (let line = 0; line < 70; line++) {
            const y = plank * plankHeight + random() * plankHeight;
            context.strokeStyle = `rgba(92,58,28,${0.03 + random() * 0.08})`;
            context.lineWidth = 0.6 + random() * 1.8;
            context.beginPath();
            context.moveTo(0, y);
            const amplitude = 1 + random() * 5;
            for (let x = 0; x <= width; x += 24)
                context.lineTo(
                    x,
                    y +
                        Math.sin((x + offset) * 0.004 + line * 0.7) * amplitude +
                        Math.sin(x * 0.019 + line) * 0.6,
                );
            context.stroke();
        }
        // Butt joints between staves, staggered per plank.
        let x = random() * 600;
        while (x < width) {
            context.fillStyle = 'rgba(70,44,22,0.35)';
            context.fillRect(x, plank * plankHeight, 2, plankHeight);
            x += 700 + random() * 700;
        }
        context.fillStyle = 'rgba(60,38,18,0.45)';
        context.fillRect(0, plank * plankHeight, width, 2);
    }
    const texture = toTexture(canvas, { anisotropy: 8 });
    return texture;
}

/** Speckled vinyl floor tiles; one texture covers 2 × 2 tiles of 0.6 m. */
function drawFloorTexture(seed: number) {
    const size = 1024;
    const { canvas, context } = canvas2d(size, size);
    const random = seededRandom(seed + 7);
    const tile = size / 2;
    for (let ty = 0; ty < 2; ty++)
        for (let tx = 0; tx < 2; tx++) {
            const tone = 0.97 + random() * 0.05;
            context.fillStyle = `rgb(${Math.round(206 * tone)},${Math.round(207 * tone)},${Math.round(200 * tone)})`;
            context.fillRect(tx * tile, ty * tile, tile, tile);
        }
    for (let i = 0; i < 9000; i++) {
        const shade = random() < 0.5 ? '120,124,120' : '236,236,230';
        context.fillStyle = `rgba(${shade},${0.12 + random() * 0.25})`;
        const s = 0.8 + random() * 2.2;
        context.fillRect(random() * size, random() * size, s, s);
    }
    context.fillStyle = 'rgba(110,112,106,0.55)';
    for (const p of [0, tile]) {
        context.fillRect(p, 0, 2, size);
        context.fillRect(0, p, size, 2);
    }
    const texture = toTexture(canvas, { anisotropy: 8 });
    texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
    return texture;
}

/**
 * Whiteboard layout (texture pixels, origin top-left). Every sketch is drawn
 * inside its own region in region-relative coordinates, so the pendulum and
 * circuit diagrams can never overlap each other or the text (they did when
 * both were placed with absolute coordinates).
 */
export const WHITEBOARD_LAYOUT = {
    width: 1536,
    height: 768,
    regions: {
        title: { x: 80, y: 60, width: 660, height: 190 },
        formulas: { x: 80, y: 270, width: 660, height: 300 },
        pendulum: { x: 800, y: 70, width: 320, height: 420 },
        circuit: { x: 1150, y: 300, width: 336, height: 400 },
    },
} as const;

type Region = (typeof WHITEBOARD_LAYOUT.regions)[keyof typeof WHITEBOARD_LAYOUT.regions];

/** Run `draw` with the origin at the region's top-left corner and clipped to it. */
function inRegion(context: CanvasRenderingContext2D, region: Region, draw: () => void) {
    context.save();
    context.beginPath();
    context.rect(region.x, region.y, region.width, region.height);
    context.clip();
    context.translate(region.x, region.y);
    draw();
    context.restore();
}

function drawWhiteboardTexture(locale: string) {
    const { width, height, regions } = WHITEBOARD_LAYOUT;
    const { canvas, context } = canvas2d(width, height);
    const gradient = context.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, '#fbfcfc');
    gradient.addColorStop(1, '#eef1f1');
    context.fillStyle = gradient;
    context.fillRect(0, 0, width, height);

    inRegion(context, regions.title, () => {
        context.fillStyle = '#1f4f8f';
        context.font = `600 84px ${UI_FONT}`;
        context.fillText('PhysiX', 0, 80);
        context.font = `500 34px ${UI_FONT}`;
        context.fillStyle = '#4a5d70';
        context.fillText(
            locale === 'vi' ? 'PHÒNG THỰC HÀNH VẬT LÍ 11' : 'GRADE 11 PHYSICS LAB',
            4,
            136,
        );
        context.strokeStyle = '#1f4f8f';
        context.lineWidth = 4;
        context.beginPath();
        context.moveTo(4, 166);
        context.lineTo(620, 166);
        context.stroke();
    });

    inRegion(context, regions.formulas, () => {
        context.font = `italic 60px Georgia, "Times New Roman", serif`;
        context.fillStyle = '#16233a';
        context.fillText('T = 2π √(l / g)', 10, 60);
        context.fillStyle = '#9c2a2a';
        context.fillText('I = U / R', 10, 170);
        context.font = `40px ${UI_FONT}`;
        context.fillStyle = '#3a4a5c';
        context.fillText(locale === 'vi' ? 'g ≈ 9,8 m/s²' : 'g ≈ 9.8 m/s²', 16, 260);
    });

    // Pendulum sketch: support, string, bob, plumb line and the angle θ.
    inRegion(context, regions.pendulum, () => {
        const pivot = { x: 150, y: 50 };
        const bob = { x: 225, y: 330 };
        context.strokeStyle = '#16233a';
        context.lineWidth = 4;
        context.beginPath();
        context.moveTo(30, pivot.y);
        context.lineTo(290, pivot.y);
        context.moveTo(pivot.x, pivot.y);
        context.lineTo(bob.x, bob.y - 22);
        context.stroke();
        context.setLineDash([10, 10]);
        context.beginPath();
        context.moveTo(pivot.x, pivot.y);
        context.lineTo(pivot.x, 380);
        context.stroke();
        context.setLineDash([]);
        context.beginPath();
        context.arc(bob.x, bob.y, 22, 0, Math.PI * 2);
        context.stroke();
        const swing = Math.atan2(bob.x - pivot.x, bob.y - pivot.y);
        context.beginPath();
        context.arc(pivot.x, pivot.y, 90, Math.PI / 2 - swing, Math.PI / 2);
        context.stroke();
        context.font = `italic 34px Georgia, serif`;
        context.fillStyle = '#16233a';
        context.fillText('θ', pivot.x + 6, pivot.y + 128);
        context.fillText('l', pivot.x + 58, pivot.y + 150);
    });

    // Measuring circuit: source, switch K, ammeter and resistor in series,
    // voltmeter across the resistor — the circuit students build on the bench.
    inRegion(context, regions.circuit, () => {
        const red = '#9c2a2a';
        const paper = '#f6f7f7';
        const left = 24;
        const right = 312;
        const top = 150;
        const bottom = 360;
        context.strokeStyle = red;
        context.fillStyle = red;
        context.lineWidth = 4;
        context.strokeRect(left, top, right - left, bottom - top);
        // Resistor R on the top wire, voltmeter V above it, leads to its ends.
        const rx = 116;
        const rw = 104;
        context.fillStyle = paper;
        context.fillRect(rx, top - 18, rw, 36);
        context.strokeRect(rx, top - 18, rw, 36);
        const meter = (cx: number, cy: number, label: string) => {
            context.fillStyle = paper;
            context.beginPath();
            context.arc(cx, cy, 32, 0, Math.PI * 2);
            context.fill();
            context.stroke();
            context.fillStyle = red;
            context.font = `600 34px ${UI_FONT}`;
            context.textAlign = 'center';
            context.fillText(label, cx, cy + 12);
            context.textAlign = 'start';
        };
        const vy = 48;
        context.beginPath();
        context.moveTo(rx, top);
        context.lineTo(rx, vy);
        context.lineTo(rx + rw / 2 - 32, vy);
        context.moveTo(rx + rw / 2 + 32, vy);
        context.lineTo(rx + rw, vy);
        context.lineTo(rx + rw, top);
        context.stroke();
        meter(rx + rw / 2, vy, 'V');
        // Ammeter A on the right-hand wire.
        meter(right, (top + bottom) / 2, 'A');
        // Cell on the left-hand wire: long (+) and short (−) plates.
        const cy = (top + bottom) / 2;
        context.fillStyle = paper;
        context.fillRect(left - 16, cy - 22, 32, 44);
        context.fillStyle = red;
        context.fillRect(left - 24, cy - 14, 48, 5);
        context.fillRect(left - 13, cy + 10, 26, 5);
        // Switch K on the bottom wire: a gap bridged by an open blade.
        const kx = 150;
        context.fillStyle = paper;
        context.fillRect(kx - 4, bottom - 6, 64, 12);
        context.fillStyle = red;
        context.beginPath();
        context.arc(kx, bottom, 6, 0, Math.PI * 2);
        context.arc(kx + 56, bottom, 6, 0, Math.PI * 2);
        context.fill();
        context.beginPath();
        context.moveTo(kx, bottom);
        context.lineTo(kx + 50, bottom - 28);
        context.stroke();
        context.font = `italic 30px Georgia, serif`;
        context.fillText('K', kx + 18, bottom + 36);
        context.fillText('R', rx + rw / 2 - 10, top + 52);
    });
    return toTexture(canvas);
}

function drawSafetyPosterTexture(locale: string) {
    const width = 600;
    const height = 840;
    const { canvas, context } = canvas2d(width, height);
    context.fillStyle = '#fbfaf5';
    context.fillRect(0, 0, width, height);
    context.fillStyle = '#1f6f5c';
    context.fillRect(0, 0, width, 150);
    context.fillStyle = '#ffffff';
    context.font = `700 40px ${UI_FONT}`;
    context.fillText(locale === 'vi' ? 'AN TOÀN' : 'LABORATORY', 40, 68);
    context.fillText(locale === 'vi' ? 'PHÒNG THÍ NGHIỆM' : 'SAFETY', 40, 120);
    const rules =
        locale === 'vi'
            ? [
                  'Đọc kĩ hướng dẫn trước khi làm.',
                  'Đặt nguồn về 0 V trước khi nối mạch.',
                  'Không chạm vào mạch đang có điện.',
                  'Giữ bàn thí nghiệm gọn gàng, khô ráo.',
                  'Báo ngay cho giáo viên khi có sự cố.',
              ]
            : [
                  'Read the procedure before starting.',
                  'Set the supply to 0 V before wiring.',
                  'Never touch a live circuit.',
                  'Keep the bench tidy and dry.',
                  'Report any incident to your teacher.',
              ];
    rules.forEach((rule, index) => {
        const y = 230 + index * 120;
        context.fillStyle = '#1f6f5c';
        context.beginPath();
        context.arc(70, y - 12, 28, 0, Math.PI * 2);
        context.fill();
        context.fillStyle = '#ffffff';
        context.font = `700 30px ${UI_FONT}`;
        context.fillText(String(index + 1), 61, y - 1);
        context.fillStyle = '#263238';
        context.font = `500 26px ${UI_FONT}`;
        const words = rule.split(' ');
        let line = '';
        let lineY = y - 10;
        for (const word of words) {
            const test = line ? `${line} ${word}` : word;
            if (context.measureText(test).width > 440) {
                context.fillText(line, 120, lineY);
                line = word;
                lineY += 34;
            } else line = test;
        }
        context.fillText(line, 120, lineY);
    });
    context.strokeStyle = '#1f6f5c';
    context.lineWidth = 10;
    context.strokeRect(5, 5, width - 10, height - 10);
    return toTexture(canvas);
}

function drawClockTexture() {
    const size = 512;
    const { canvas, context } = canvas2d(size, size);
    const c = size / 2;
    context.fillStyle = '#fdfdfb';
    context.beginPath();
    context.arc(c, c, c, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = '#1d2530';
    for (let i = 0; i < 60; i++) {
        const a = (i / 60) * Math.PI * 2;
        const long = i % 5 === 0;
        context.save();
        context.translate(c, c);
        context.rotate(a);
        context.fillRect(-(long ? 5 : 2), -c + 18, long ? 10 : 4, long ? 34 : 16);
        context.restore();
    }
    context.font = `500 52px ${UI_FONT}`;
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    for (let h = 1; h <= 12; h++) {
        const a = (h / 12) * Math.PI * 2;
        context.fillText(String(h), c + Math.sin(a) * 170, c - Math.cos(a) * 170);
    }
    const hand = (angle: number, length: number, width: number, color: string) => {
        context.save();
        context.translate(c, c);
        context.rotate(angle);
        context.fillStyle = color;
        context.fillRect(-width / 2, -length, width, length + 24);
        context.restore();
    };
    hand((10 / 12) * Math.PI * 2 + (10 / 60) * (Math.PI / 6), 120, 14, '#1d2530');
    hand((10 / 60) * Math.PI * 2, 180, 9, '#1d2530');
    hand((38 / 60) * Math.PI * 2, 200, 3, '#c0392b');
    context.fillStyle = '#c0392b';
    context.beginPath();
    context.arc(c, c, 12, 0, Math.PI * 2);
    context.fill();
    return toTexture(canvas);
}

/** Painted exterior seen through the windows: sky, tree line and lawn. */
function drawOutdoorTexture(seed: number) {
    const width = 2048;
    const height = 1024;
    const { canvas, context } = canvas2d(width, height);
    const random = seededRandom(seed + 31);
    const sky = context.createLinearGradient(0, 0, 0, height * 0.62);
    sky.addColorStop(0, '#9fc3dd');
    sky.addColorStop(1, '#e6f0f3');
    context.fillStyle = sky;
    context.fillRect(0, 0, width, height);
    // Soft clouds.
    for (let i = 0; i < 14; i++) {
        const x = random() * width;
        const y = 60 + random() * 260;
        const cloud = context.createRadialGradient(x, y, 0, x, y, 90 + random() * 120);
        cloud.addColorStop(0, 'rgba(255,255,255,0.55)');
        cloud.addColorStop(1, 'rgba(255,255,255,0)');
        context.fillStyle = cloud;
        context.fillRect(x - 260, y - 160, 520, 320);
    }
    // Distant building band.
    context.fillStyle = '#c9d3d6';
    let bx = 0;
    while (bx < width) {
        const w = 120 + random() * 220;
        const h = 60 + random() * 120;
        context.fillRect(bx, height * 0.58 - h, w - 8, h);
        bx += w;
    }
    // Lawn.
    const lawn = context.createLinearGradient(0, height * 0.6, 0, height);
    lawn.addColorStop(0, '#9db77c');
    lawn.addColorStop(1, '#6f8f52');
    context.fillStyle = lawn;
    context.fillRect(0, height * 0.6, width, height * 0.4);
    // Tree crowns as layered blobs with a lit upper side.
    for (let i = 0; i < 26; i++) {
        const x = random() * width;
        const base = height * (0.6 + random() * 0.08);
        const r = 70 + random() * 90;
        context.fillStyle = '#5c4632';
        context.fillRect(x - 8, base - r * 0.6, 16, r * 0.8);
        for (let j = 0; j < 7; j++) {
            const ox = (random() - 0.5) * r * 1.2;
            const oy = -r * (0.7 + random() * 0.8);
            const rr = r * (0.45 + random() * 0.35);
            const shade = context.createRadialGradient(
                x + ox - rr * 0.3,
                base + oy - rr * 0.4,
                rr * 0.1,
                x + ox,
                base + oy,
                rr,
            );
            shade.addColorStop(0, '#9fbf7a');
            shade.addColorStop(1, '#5d7d45');
            context.fillStyle = shade;
            context.beginPath();
            context.arc(x + ox, base + oy, rr, 0, Math.PI * 2);
            context.fill();
        }
    }
    return toTexture(canvas, { anisotropy: 2 });
}

/** One-metre rule, 2048 px per metre; drawn as seen from above. */
function drawMetreRuleTexture() {
    const width = 2048;
    const height = 64;
    const { canvas, context } = canvas2d(width, height);
    context.fillStyle = '#ead8a0';
    context.fillRect(0, 0, width, height);
    const pxPerMm = width / 1000;
    context.fillStyle = '#1d1d1d';
    for (let mm = 0; mm <= 1000; mm++) {
        const x = Math.min(width - 1.5, mm * pxPerMm);
        const length = mm % 100 === 0 ? 30 : mm % 10 === 0 ? 22 : mm % 5 === 0 ? 15 : 9;
        context.fillRect(x, 0, mm % 10 === 0 ? 1.6 : 1, length);
    }
    context.font = `600 15px ${UI_FONT}`;
    context.textAlign = 'center';
    for (let cm = 1; cm < 100; cm++) {
        if (cm % 10 === 0) context.font = `700 20px ${UI_FONT}`;
        else context.font = `500 13px ${UI_FONT}`;
        context.fillText(String(cm), cm * 10 * pxPerMm, 48);
    }
    return toTexture(canvas, { anisotropy: 8 });
}

/**
 * Semicircular protractor, mapped in shape metres: x ∈ [-R, R],
 * y ∈ [-R, top]. Zero is the vertical through the suspension point.
 */
function drawProtractorTexture(radius: number, top: number) {
    const width = 768;
    const spanY = radius + top;
    const height = Math.round((width * spanY) / (2 * radius));
    const { canvas, context } = canvas2d(width, height);
    const px = width / (2 * radius);
    const cx = width / 2;
    const cy = top * px;
    context.fillStyle = 'rgba(255,250,235,0.86)';
    context.beginPath();
    context.moveTo(0, 0);
    context.lineTo(width, 0);
    context.lineTo(width, cy);
    context.arc(cx, cy, radius * px, 0, Math.PI);
    context.closePath();
    context.fill();
    context.strokeStyle = 'rgba(20,52,92,0.95)';
    context.fillStyle = 'rgba(20,52,92,0.95)';
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    for (let degree = -90; degree <= 90; degree++) {
        const angle = (degree * Math.PI) / 180;
        const major = degree % 10 === 0;
        const mid = degree % 5 === 0;
        const outer = radius * px - 3;
        const inner = outer - (major ? 50 : mid ? 33 : 15);
        context.lineWidth = major ? 6 : mid ? 4 : 1.8;
        context.beginPath();
        context.moveTo(cx + Math.sin(angle) * inner, cy + Math.cos(angle) * inner);
        context.lineTo(cx + Math.sin(angle) * outer, cy + Math.cos(angle) * outer);
        context.stroke();
        if (major && Math.abs(degree) < 90) {
            const labelRadius = inner - 29;
            context.font = `600 ${degree === 0 ? 34 : 29}px ${UI_FONT}`;
            context.fillText(
                String(Math.abs(degree)),
                cx + Math.sin(angle) * labelRadius,
                cy + Math.cos(angle) * labelRadius,
            );
        }
    }
    context.lineWidth = 1.5;
    context.beginPath();
    context.arc(cx, cy, radius * px * 0.42, 0, Math.PI);
    context.stroke();
    context.beginPath();
    context.arc(cx, cy, 5, 0, Math.PI * 2);
    context.fill();
    const texture = toTexture(canvas, { anisotropy: 8 });
    return texture;
}

export type MeterKind = 'ammeter' | 'voltmeter';

export const METER_SCALES: Record<
    MeterKind,
    { max: number; major: number; minor: number; unit: string }
> = {
    ammeter: { max: 600, major: 100, minor: 10, unit: 'mA' },
    voltmeter: { max: 12, major: 2, minor: 0.2, unit: 'V' },
};

/** Dial face in the dial's own frame; pivot and arc match METER_SPEC. */
function drawMeterDialTexture(kind: MeterKind, positiveSide: 1 | -1 = 1) {
    const { width: dialW, height: dialH, pivotFromCenter, scaleRadius } = METER_SPEC.dial;
    const width = 768;
    const height = Math.round((width * dialH) / dialW);
    const { canvas, context } = canvas2d(width, height);
    const px = width / dialW;
    const cx = width / 2;
    const cy = height / 2 - pivotFromCenter * px;
    const scale = METER_SCALES[kind];
    context.fillStyle = '#f5f2e8';
    context.fillRect(0, 0, width, height);
    const sweep = METER_SPEC.halfSweep;
    const toAngle = (value: number) => -sweep + (2 * sweep * value) / scale.max;
    const r = scaleRadius * px;
    // Anti-parallax mirror band.
    context.strokeStyle = 'rgba(160,170,178,0.9)';
    context.lineWidth = 9;
    context.beginPath();
    context.arc(cx, cy, r - 16, -Math.PI / 2 - sweep, -Math.PI / 2 + sweep);
    context.stroke();
    context.strokeStyle = '#1b1f24';
    context.lineWidth = 2.2;
    context.beginPath();
    context.arc(cx, cy, r, -Math.PI / 2 - sweep, -Math.PI / 2 + sweep);
    context.stroke();
    context.fillStyle = '#1b1f24';
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    const steps = Math.round(scale.max / scale.minor);
    for (let i = 0; i <= steps; i++) {
        const value = i * scale.minor;
        const angle = toAngle(value);
        const isMajor = Math.abs(value / scale.major - Math.round(value / scale.major)) < 1e-6;
        const isMid =
            !isMajor &&
            Math.abs((2 * value) / scale.major - Math.round((2 * value) / scale.major)) < 1e-6;
        const length = isMajor ? 26 : isMid ? 18 : 10;
        context.lineWidth = isMajor ? 2.6 : 1.4;
        context.beginPath();
        context.moveTo(cx + Math.sin(angle) * r, cy - Math.cos(angle) * r);
        context.lineTo(cx + Math.sin(angle) * (r + length), cy - Math.cos(angle) * (r + length));
        context.stroke();
        if (isMajor) {
            context.font = `600 30px ${UI_FONT}`;
            const lr = r + 50;
            context.fillText(
                String(Math.round(value)),
                cx + Math.sin(angle) * lr,
                cy - Math.cos(angle) * lr,
            );
        }
    }
    context.font = `700 62px ${UI_FONT}`;
    context.fillText(scale.unit, cx, cy - r * 0.42);
    context.font = `500 22px ${UI_FONT}`;
    context.fillStyle = '#4a525a';
    context.fillText('DC   2.5', cx, cy - r * 0.16);
    // Zero-adjust and terminal polarity reminders printed on the dial skirt.
    context.font = `600 24px ${UI_FONT}`;
    context.fillStyle = '#1b1f24';
    const plusX = positiveSide > 0 ? width - 60 : 60;
    context.fillText('−', width - plusX, height - 34);
    context.fillStyle = '#b3261e';
    context.fillText('+', plusX, height - 34);
    return toTexture(canvas, { anisotropy: 8 });
}

/** Front panel of the DC supply, drawn in panel metres (no display window). */
function drawPsuPanelTexture() {
    const panelW = PSU_SPEC.width - 0.008;
    const panelBottom = PSU_SPEC.footHeight + 0.004;
    const panelTop = PSU_SPEC.height - 0.004;
    const panelH = panelTop - panelBottom;
    const width = 1024;
    const height = Math.round((width * panelH) / panelW);
    const { canvas, context } = canvas2d(width, height);
    const px = width / panelW;
    const X = (x: number) => (x + panelW / 2) * px;
    const Y = (y: number) => (panelTop - y) * px;
    context.fillStyle = '#d3d8dc';
    context.fillRect(0, 0, width, height);
    const random = seededRandom(5);
    for (let i = 0; i < 500; i++) {
        context.fillStyle = `rgba(255,255,255,${random() * 0.05})`;
        context.fillRect(0, random() * height, width, 1);
    }
    context.fillStyle = '#2a3a4c';
    context.fillRect(0, 0, width, Y(0.106) - 2);
    context.fillStyle = '#e9eef2';
    context.font = `700 30px ${UI_FONT}`;
    context.textBaseline = 'middle';
    context.fillText('DC POWER SUPPLY', 26, Y(0.111));
    context.font = `500 24px ${UI_FONT}`;
    context.textAlign = 'right';
    context.fillText('0 – 12 V DC · 3 A', width - 26, Y(0.111));
    context.textAlign = 'center';
    context.fillStyle = '#26323e';
    const { knob, posts, powerSwitch, outputLed } = PSU_SPEC;
    const kx = X(knob.x);
    const ky = Y(knob.y);
    const kr = knob.radius * px;
    context.font = `600 19px ${UI_FONT}`;
    for (let v = 0; v <= 12; v++) {
        const angle = ((-135 + (270 * v) / 12) * Math.PI) / 180;
        const inner = kr + 10;
        const outer = kr + (v % 2 === 0 ? 24 : 17);
        context.lineWidth = v % 2 === 0 ? 3 : 2;
        context.strokeStyle = '#26323e';
        context.beginPath();
        context.moveTo(kx + Math.sin(angle) * inner, ky - Math.cos(angle) * inner);
        context.lineTo(kx + Math.sin(angle) * outer, ky - Math.cos(angle) * outer);
        context.stroke();
        if (v % 2 === 0)
            context.fillText(
                String(v),
                kx + Math.sin(angle) * (kr + 40),
                ky - Math.cos(angle) * (kr + 40),
            );
    }
    context.font = `600 17px ${UI_FONT}`;
    context.fillText('VOLTAGE', X(-0.099), Y(knob.y));
    context.font = `700 34px ${UI_FONT}`;
    context.fillText('−', X(posts.negX), Y(posts.y + 0.02));
    context.fillStyle = '#b3261e';
    context.fillText('+', X(posts.posX), Y(posts.y + 0.02));
    context.fillStyle = '#26323e';
    context.font = `600 18px ${UI_FONT}`;
    context.fillText('OUTPUT', (X(posts.negX) + X(posts.posX)) / 2, Y(posts.y - 0.021));
    context.fillText('POWER', X(powerSwitch.x), Y(powerSwitch.y - 0.014));
    context.fillText('ON', X(outputLed.x), Y(outputLed.y - 0.014));
    return toTexture(canvas, { anisotropy: 8 });
}

/** Seven-segment style readout drawn into an existing canvas texture. */
export function createLcdTexture() {
    const { canvas } = canvas2d(384, 140);
    const texture = toTexture(canvas, { anisotropy: 4 });
    return texture;
}

export function drawLcd(texture: THREE.CanvasTexture, voltage: number, lit: boolean) {
    const canvas = texture.image as HTMLCanvasElement;
    const context = canvas.getContext('2d')!;
    const { width, height } = canvas;
    context.fillStyle = '#0c1a14';
    context.fillRect(0, 0, width, height);
    context.font = `700 96px ${MONO_FONT}`;
    context.textAlign = 'right';
    context.textBaseline = 'middle';
    context.fillStyle = lit ? '#8dffc0' : '#58c792';
    context.fillText(voltage.toFixed(2), width - 70, height / 2 + 4);
    context.font = `700 42px ${UI_FONT}`;
    context.fillText('V', width - 18, height / 2 + 22);
    texture.needsUpdate = true;
}

/** Printed top of the resistor board (seen from above, front edge at the bottom). */
function drawResistorBoardTexture(letter: string, resistance: string, material: string) {
    const { width: boardW, depth: boardD } = RESISTOR_SPEC;
    const width = 768;
    const height = Math.round((width * boardD) / boardW);
    const { canvas, context } = canvas2d(width, height);
    const px = width / boardW;
    context.fillStyle = '#ebe5d3';
    context.fillRect(0, 0, width, height);
    context.strokeStyle = 'rgba(60,60,60,0.35)';
    context.lineWidth = 3;
    context.strokeRect(12, 12, width - 24, height - 24);
    // Front strip (z > 0.008): identification, between the two posts.
    const frontY = (boardD / 2 + RESISTOR_SPEC.postZ) * px;
    context.fillStyle = '#1b1f24';
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.font = `800 46px ${UI_FONT}`;
    context.fillText(letter, width / 2 - 150, frontY + 8);
    context.font = `700 38px ${UI_FONT}`;
    context.fillText(resistance, width / 2 + 40, frontY - 6);
    context.font = `500 24px ${UI_FONT}`;
    context.fillStyle = '#4a525a';
    context.fillText(material, width / 2 + 40, frontY + 30);
    context.beginPath();
    context.arc(width / 2 - 150, frontY + 8, 34, 0, Math.PI * 2);
    context.strokeStyle = '#1b1f24';
    context.lineWidth = 4;
    context.stroke();
    return toTexture(canvas, { anisotropy: 8 });
}

export const createWoodTexture = cached('Wood', drawWoodTexture);
export const createFloorTexture = cached('Floor', drawFloorTexture);
export const createWhiteboardTexture = cached('Whiteboard', drawWhiteboardTexture);
export const createSafetyPosterTexture = cached('SafetyPoster', drawSafetyPosterTexture);
export const createClockTexture = cached('Clock', drawClockTexture);
export const createOutdoorTexture = cached('Outdoor', drawOutdoorTexture);
export const createMetreRuleTexture = cached('MetreRule', drawMetreRuleTexture);
export const createProtractorTexture = cached('Protractor', drawProtractorTexture);
export const createMeterDialTexture = cached('MeterDial', drawMeterDialTexture);
export const createPsuPanelTexture = cached('PsuPanel', drawPsuPanelTexture);
export const createResistorBoardTexture = cached('ResistorBoard', drawResistorBoardTexture);
