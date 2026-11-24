import { useMemo } from 'react';

import type { OrbitLimits } from './labSceneConfig';

/**
 * Visual-validation modes, active only with `?sceneDebug=` in the URL:
 *   wireframe  — draw every surface as wireframe (scene override material)
 *   orbit      — lift orbit limits for back, side, low and high views
 */
export function useSceneDebugModes(): Set<string> {
    return useMemo(() => {
        if (typeof window === 'undefined') return new Set<string>();
        const value = new URLSearchParams(window.location.search).get('sceneDebug') ?? '';
        return new Set(value.split(',').filter(Boolean));
    }, []);
}

export function orbitLimitsFor(modes: Set<string>, limits: OrbitLimits): OrbitLimits {
    if (!modes.has('orbit'))
        return {
            minDistance: limits.minDistance,
            maxDistance: limits.maxDistance,
            minPolarAngle: limits.minPolarAngle,
            maxPolarAngle: limits.maxPolarAngle,
            minAzimuthAngle: limits.minAzimuthAngle,
            maxAzimuthAngle: limits.maxAzimuthAngle,
        };
    return {
        minDistance: 0.15,
        maxDistance: 12,
        minPolarAngle: 0,
        maxPolarAngle: Math.PI,
        minAzimuthAngle: -Infinity,
        maxAzimuthAngle: Infinity,
    };
}
