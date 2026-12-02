let cached: boolean | null = null;

/** Whether this browser can create a WebGL 2.0 context (checked once per page). */
export function hasWebGL2(): boolean {
    if (cached !== null) return cached;
    try {
        const canvas = document.createElement('canvas');
        const gl = canvas.getContext('webgl2');
        cached = !!gl;
        // Release the probe context immediately instead of waiting for GC.
        gl?.getExtension('WEBGL_lose_context')?.loseContext();
    } catch {
        cached = false;
    }
    return cached;
}

/** Test helper: forget the cached probe result. */
export function resetWebGL2Probe(): void {
    cached = null;
}
