import React, { useMemo } from 'react';
import * as THREE from 'three';

import type { CircuitWire, PortId } from '@/simulation-core/solvers/electrical/ohmsLawSolver';

export interface PortPositionMap {
    [key: string]: [number, number, number];
}

interface PortWireConnectorProps {
    wires: readonly CircuitWire[];
    portPositions: Record<PortId, [number, number, number]>;
    activePort: PortId | null;
    hoveredPort: PortId | null;
    onPortClick: (port: PortId) => void;
    onWireClick?: (wireId: string) => void;
}

const WIRE_COLOR_MAP: Record<string, string> = {
    red: '#e53e3e',
    black: '#1a202c',
    blue: '#3182ce',
    yellow: '#d69e2e',
    green: '#38a169',
};

function WireMesh({
    wire,
    startPos,
    endPos,
    onWireClick,
}: {
    wire: CircuitWire;
    startPos: [number, number, number];
    endPos: [number, number, number];
    onWireClick?: (wireId: string) => void;
}) {
    const { geometry } = useMemo(() => {
        const vStart = new THREE.Vector3(...startPos);
        const vEnd = new THREE.Vector3(...endPos);

        // Compute midpoint with natural physical sag
        const dist = vStart.distanceTo(vEnd);
        const vMid = vStart.clone().add(vEnd).multiplyScalar(0.5);
        // Sag drops down proportional to distance, but remains above table (y >= 1.01)
        const sag = Math.min(0.25, Math.max(0.08, dist * 0.15));
        vMid.y -= sag;

        const path = new THREE.CatmullRomCurve3([
            vStart,
            vStart.clone().add(new THREE.Vector3(0, 0.04, 0)),
            vMid,
            vEnd.clone().add(new THREE.Vector3(0, 0.04, 0)),
            vEnd,
        ]);

        const geom = new THREE.TubeGeometry(path, 32, 0.012, 8, false);
        return { geometry: geom };
    }, [startPos, endPos]);

    const hexColor = WIRE_COLOR_MAP[wire.color] || '#3182ce';

    return (
        <group>
            {/* Jack boot on start */}
            <mesh position={startPos}>
                <cylinderGeometry args={[0.02, 0.02, 0.05, 12]} />
                <meshStandardMaterial color={hexColor} roughness={0.3} metalness={0.2} />
            </mesh>
            {/* Jack boot on end */}
            <mesh position={endPos}>
                <cylinderGeometry args={[0.02, 0.02, 0.05, 12]} />
                <meshStandardMaterial color={hexColor} roughness={0.3} metalness={0.2} />
            </mesh>
            {/* Flexible Wire Tube */}
            <mesh
                geometry={geometry}
                onClick={(e) => {
                    e.stopPropagation();
                    if (onWireClick) onWireClick(wire.id);
                }}
            >
                <meshStandardMaterial color={hexColor} roughness={0.5} metalness={0.1} />
            </mesh>
        </group>
    );
}

export const PortWireConnector: React.FC<PortWireConnectorProps> = ({
    wires,
    portPositions,
    activePort,
    hoveredPort,
    onPortClick,
    onWireClick,
}) => {
    return (
        <group name="port-wires-layer">
            {/* Render all connected wires */}
            {wires.map((wire) => {
                const start = portPositions[wire.from];
                const end = portPositions[wire.to];
                if (!start || !end) return null;
                return (
                    <WireMesh
                        key={wire.id}
                        wire={wire}
                        startPos={start}
                        endPos={end}
                        onWireClick={onWireClick}
                    />
                );
            })}

            {/* Render terminal socket rings */}
            {(Object.keys(portPositions) as PortId[]).map((portId) => {
                const pos = portPositions[portId];
                const isSelected = activePort === portId;
                const isHovered = hoveredPort === portId;
                const isPosTerminal =
                    portId.includes('pos') || portId === 'sw_in' || portId === 'res_in';

                const baseColor = isPosTerminal ? '#e53e3e' : '#1a202c';
                const ringColor = isSelected ? '#38a169' : isHovered ? '#ecc94b' : baseColor;

                return (
                    <group key={portId} position={pos}>
                        {/* Interactive Clickable Target Sphere */}
                        <mesh
                            onClick={(e) => {
                                e.stopPropagation();
                                onPortClick(portId);
                            }}
                        >
                            <sphereGeometry args={[0.04, 16, 16]} />
                            <meshStandardMaterial
                                color={ringColor}
                                emissive={
                                    isSelected ? '#38a169' : isHovered ? '#ecc94b' : '#000000'
                                }
                                emissiveIntensity={isSelected ? 0.6 : isHovered ? 0.4 : 0.0}
                                roughness={0.3}
                                metalness={0.7}
                            />
                        </mesh>
                        {/* Metallic terminal post collar */}
                        <mesh position={[0, -0.02, 0]}>
                            <cylinderGeometry args={[0.025, 0.025, 0.04, 16]} />
                            <meshStandardMaterial color="#d69e2e" metalness={0.8} roughness={0.2} />
                        </mesh>
                    </group>
                );
            })}
        </group>
    );
};
