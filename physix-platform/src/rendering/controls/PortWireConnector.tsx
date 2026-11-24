import type { ThreeEvent } from '@react-three/fiber';
import React, { useEffect, useMemo, useState } from 'react';
import * as THREE from 'three';

import {
    createBananaPlugGeometry,
    createBindingPostGeometry,
} from '@/rendering/geometry/labGeometry';
import { BINDING_POST, type PortFrame, WIRE_RADIUS } from '@/rendering/scenes/ohmsLawLabConfig';
import type { CircuitWire, PortId } from '@/simulation-core/solvers/electrical/ohmsLawSolver';

import { computeWirePath, type LeadEnd, type Point3, stackLeadEnds } from './wirePath';

interface PortWireConnectorProps {
    wires: readonly CircuitWire[];
    /** Socket position and outward axis of every binding post. */
    ports: Record<PortId, PortFrame>;
    activePort: PortId | null;
    /** Externally highlighted port; local pointer hover is also shown. */
    hoveredPort?: PortId | null;
    onPortClick: (port: PortId) => void;
    onWireClick?: (wireId: string) => void;
    /** Lowest allowed lead centre-line height at world (x, z). */
    clearanceAt: (x: number, z: number) => number;
}

/** PVC insulation colours of standard 4 mm test leads. */
const WIRE_COLOR_MAP: Record<string, string> = {
    red: '#c62828',
    black: '#202326',
    blue: '#1e5fb4',
    yellow: '#e0b21b',
    green: '#2e8b57',
};

const UP = new THREE.Vector3(0, 1, 0);

function axisQuaternion(direction: Point3) {
    return new THREE.Quaternion().setFromUnitVectors(
        UP,
        new THREE.Vector3(...direction).normalize(),
    );
}

function isPositiveTerminal(port: PortId) {
    return port.includes('pos') || port === 'sw_in' || port === 'res_in';
}

function setCursor(value: string) {
    document.body.style.cursor = value;
}

function WireMesh({
    wire,
    start,
    end,
    plugGeometry,
    clearanceAt,
    onWireClick,
}: {
    wire: CircuitWire;
    start: LeadEnd;
    end: LeadEnd;
    plugGeometry: THREE.BufferGeometry;
    clearanceAt: (x: number, z: number) => number;
    onWireClick?: (wireId: string) => void;
}) {
    const [hovered, setHovered] = useState(false);
    const geometry = useMemo(() => {
        const points = computeWirePath(start.exit, start.direction, end.exit, end.direction, {
            clearanceAt,
        });
        const curve = new THREE.CatmullRomCurve3(
            points.map((p) => new THREE.Vector3(...p)),
            false,
            'centripetal',
        );
        return new THREE.TubeGeometry(curve, 120, WIRE_RADIUS, 10, false);
    }, [start, end, clearanceAt]);
    useEffect(() => () => geometry.dispose(), [geometry]);
    const color = WIRE_COLOR_MAP[wire.color] ?? WIRE_COLOR_MAP.blue;
    const highlight = hovered && Boolean(onWireClick);
    return (
        <group name={`lead-${wire.id}`}>
            {[start, end].map((plug, index) => (
                <mesh
                    key={index}
                    geometry={plugGeometry}
                    position={plug.seat}
                    quaternion={axisQuaternion(plug.direction)}
                    castShadow
                >
                    <meshStandardMaterial color={color} roughness={0.42} />
                </mesh>
            ))}
            <mesh
                geometry={geometry}
                castShadow
                onClick={(event) => {
                    event.stopPropagation();
                    onWireClick?.(wire.id);
                }}
                onPointerOver={(event: ThreeEvent<PointerEvent>) => {
                    event.stopPropagation();
                    setHovered(true);
                    if (onWireClick) setCursor('pointer');
                }}
                onPointerOut={() => {
                    setHovered(false);
                    setCursor('');
                }}
            >
                <meshPhysicalMaterial
                    color={color}
                    roughness={0.38}
                    clearcoat={0.4}
                    clearcoatRoughness={0.3}
                    emissive={highlight ? color : '#000000'}
                    emissiveIntensity={highlight ? 0.35 : 0}
                />
            </mesh>
        </group>
    );
}

export const PortWireConnector: React.FC<PortWireConnectorProps> = ({
    wires,
    ports,
    activePort,
    hoveredPort = null,
    onPortClick,
    onWireClick,
    clearanceAt,
}) => {
    const [pointerPort, setPointerPort] = useState<PortId | null>(null);
    const postGeometry = useMemo(() => createBindingPostGeometry(), []);
    const plugGeometry = useMemo(() => createBananaPlugGeometry(), []);
    useEffect(
        () => () => {
            postGeometry.dispose();
            plugGeometry.dispose();
            setCursor('');
        },
        [postGeometry, plugGeometry],
    );
    const capMaterials = useMemo(
        () => ({
            positive: new THREE.MeshPhysicalMaterial({
                color: '#c62828',
                roughness: 0.32,
                clearcoat: 0.5,
            }),
            negative: new THREE.MeshPhysicalMaterial({
                color: '#1f2328',
                roughness: 0.32,
                clearcoat: 0.5,
            }),
        }),
        [],
    );
    useEffect(
        () => () => {
            capMaterials.positive.dispose();
            capMaterials.negative.dispose();
        },
        [capMaterials],
    );

    const seats = useMemo(
        () => stackLeadEnds(wires, ports, BINDING_POST.plugLength),
        [wires, ports],
    );

    return (
        <group name="port-wires-layer">
            {seats.map((seat) =>
                seat ? (
                    <WireMesh
                        key={seat.wire.id}
                        wire={seat.wire}
                        start={seat.start}
                        end={seat.end}
                        plugGeometry={plugGeometry}
                        clearanceAt={clearanceAt}
                        onWireClick={onWireClick}
                    />
                ) : null,
            )}

            {(Object.keys(ports) as PortId[]).map((portId) => {
                const frame = ports[portId];
                const isSelected = activePort === portId;
                const isHovered = !isSelected && (hoveredPort === portId || pointerPort === portId);
                return (
                    <group
                        key={portId}
                        name={`terminal-${portId}`}
                        position={frame.mount}
                        quaternion={axisQuaternion(frame.direction)}
                    >
                        <mesh
                            geometry={postGeometry}
                            material={
                                isPositiveTerminal(portId)
                                    ? capMaterials.positive
                                    : capMaterials.negative
                            }
                            castShadow
                        />
                        {(isSelected || isHovered) && (
                            <mesh
                                position={[0, BINDING_POST.height + 0.001, 0]}
                                rotation={[Math.PI / 2, 0, 0]}
                            >
                                <torusGeometry
                                    args={[BINDING_POST.capRadius + 0.0025, 0.0011, 8, 32]}
                                />
                                <meshBasicMaterial
                                    color={isSelected ? '#2fd27a' : '#f2c94c'}
                                    toneMapped={false}
                                />
                            </mesh>
                        )}
                        {/* Enlarged pick target around the post; never drawn. */}
                        <mesh
                            position={[0, BINDING_POST.height * 0.65, 0]}
                            onClick={(event) => {
                                event.stopPropagation();
                                onPortClick(portId);
                            }}
                            onPointerOver={(event) => {
                                event.stopPropagation();
                                setPointerPort(portId);
                                setCursor('pointer');
                            }}
                            onPointerOut={() => {
                                setPointerPort((current) => (current === portId ? null : current));
                                setCursor('');
                            }}
                        >
                            <sphereGeometry args={[0.016, 12, 10]} />
                            <meshBasicMaterial
                                transparent
                                opacity={0}
                                depthWrite={false}
                                colorWrite={false}
                            />
                        </mesh>
                    </group>
                );
            })}
        </group>
    );
};
