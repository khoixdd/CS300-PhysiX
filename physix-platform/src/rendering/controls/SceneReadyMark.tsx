import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';

/**
 * Built-in timing for the Vision performance targets ("an experiment is ready
 * to use within 5 s / 20 s"): records `physix:scene-ready:<name>` with the
 * User Timing API once the first frame of the 3D scene has been drawn. The
 * mark costs one timestamp and is read by `scripts/perf/measure-performance.mjs`
 * or the browser's Performance panel.
 */
export default function SceneReadyMark({ name }: { name: string }) {
    const marked = useRef(false);
    useFrame(() => {
        if (marked.current) return;
        marked.current = true;
        // useFrame runs before the frame is rendered; the next animation frame
        // starts after it has been presented.
        requestAnimationFrame(() => {
            try {
                performance.mark(`physix:scene-ready:${name}`);
            } catch {
                // User Timing unavailable: timing is optional.
            }
        });
    });
    return null;
}
