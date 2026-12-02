import { ContactShadows } from '@react-three/drei';
import { memo } from 'react';

import { LAB_BENCH } from './labSceneConfig';

/**
 * Soft ambient-occlusion contact shadows on the bench top, captured once.
 *
 * Only geometry within `reach` metres above the surface contributes, so
 * moving parts higher up (the pendulum bob) never bake into the texture.
 * Change `captureKey` to re-capture after apparatus on the bench changes.
 * The capture plane sits 1 mm above the top so the bench itself is excluded.
 */
function BenchContactShadows({
    reach,
    captureKey = 'static',
}: {
    reach: number;
    captureKey?: string;
}) {
    return (
        <ContactShadows
            key={captureKey}
            frames={1}
            position={[LAB_BENCH.centerX, LAB_BENCH.topY + 0.001, LAB_BENCH.centerZ]}
            scale={[LAB_BENCH.width, LAB_BENCH.depth]}
            resolution={1024}
            far={reach}
            blur={2.2}
            opacity={0.55}
            color="#1b2026"
        />
    );
}

// Static apparatus: skip re-rendering when the scene re-renders for a new
// simulation snapshot (SCRUM-33).
export default memo(BenchContactShadows);
