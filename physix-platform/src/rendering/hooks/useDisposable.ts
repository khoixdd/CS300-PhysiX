import { useEffect, useMemo } from 'react';

/**
 * Create a GPU resource (geometry, material, texture) once per `key` and
 * dispose it when the key changes or the component unmounts.
 */
export function useDisposable<T extends { dispose(): void }>(
    factory: () => T,
    key: string | number | boolean | null = null,
): T {
    // The factory is intentionally keyed only by `key`; it closes over values
    // that `key` already summarises.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    const value = useMemo(() => factory(), [key]);
    useEffect(() => () => value.dispose(), [value]);
    return value;
}
