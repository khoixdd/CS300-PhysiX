import { useThree } from '@react-three/fiber';
import { useCallback } from 'react';

/**
 * Enable or disable camera navigation from inside the canvas, for example
 * while the bob is being dragged. The controls are read at call time from the
 * R3F store, so the latest default controls are always the ones affected.
 */
export function useCameraInteraction() {
    const get = useThree((state) => state.get);
    return useCallback(
        (enabled: boolean) => {
            const controls = get().controls as unknown as { enabled: boolean } | null;
            if (controls) controls.enabled = enabled;
        },
        [get],
    );
}
