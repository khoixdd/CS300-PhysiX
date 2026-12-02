import { RoundedBox } from '@react-three/drei';
import { memo, useMemo } from 'react';
import * as THREE from 'three';

import { useLocale } from '@/content/localize';
import {
    createRoundedSlab,
    fitSlabTexture,
    GLASSWARE_PROFILES,
    lathe,
} from '@/rendering/geometry/labGeometry';
import { useDisposable } from '@/rendering/hooks/useDisposable';
import {
    createClockTexture,
    createFloorTexture,
    createOutdoorTexture,
    createSafetyPosterTexture,
    createWhiteboardTexture,
    createWoodTexture,
    seededRandom,
} from '@/rendering/materials/labTextures';

import { LAB_BENCH, LAB_ROOM, type Vec3 } from './labSceneConfig';

/**
 * Reproducible metric laboratory set (see labSceneConfig for the frame).
 * Walls are solid boxes outside the interior faces; window and door openings
 * are real gaps between wall pieces. Every furnishing is placed from its
 * support surface: floor (y = 0), wall faces, shelf tops or the bench top.
 */

const { minX, maxX, minZ, maxZ, ceilingY, wallThickness: T } = LAB_ROOM;
const ROOM_W = maxX - minX;
const ROOM_D = maxZ - minZ;
const ROOM_CX = (minX + maxX) / 2;
const ROOM_CZ = (minZ + maxZ) / 2;

/** Box spanning explicit min/max corners — keeps wall pieces datum-driven. */
function Block({
    from,
    to,
    material,
    castShadow = false,
    receiveShadow = true,
}: {
    from: Vec3;
    to: Vec3;
    material: THREE.Material;
    castShadow?: boolean;
    receiveShadow?: boolean;
}) {
    return (
        <mesh
            position={[(from[0] + to[0]) / 2, (from[1] + to[1]) / 2, (from[2] + to[2]) / 2]}
            material={material}
            castShadow={castShadow}
            receiveShadow={receiveShadow}
        >
            <boxGeometry args={[to[0] - from[0], to[1] - from[1], to[2] - from[2]]} />
        </mesh>
    );
}

interface RoomMaterials {
    wall: THREE.MeshStandardMaterial;
    accentWall: THREE.MeshStandardMaterial;
    skirting: THREE.MeshStandardMaterial;
    aluminium: THREE.MeshStandardMaterial;
    steel: THREE.MeshStandardMaterial;
    darkSteel: THREE.MeshStandardMaterial;
    laminate: THREE.MeshStandardMaterial;
    laminateDoor: THREE.MeshStandardMaterial;
    glass: THREE.MeshPhysicalMaterial;
    labGlass: THREE.MeshPhysicalMaterial;
    rubber: THREE.MeshStandardMaterial;
}

function useRoomMaterials(): RoomMaterials {
    return useDisposable(() => {
        const materials: RoomMaterials = {
            wall: new THREE.MeshStandardMaterial({ color: '#eceee9', roughness: 0.92 }),
            accentWall: new THREE.MeshStandardMaterial({ color: '#dfe6e3', roughness: 0.9 }),
            skirting: new THREE.MeshStandardMaterial({ color: '#8d969a', roughness: 0.6 }),
            aluminium: new THREE.MeshStandardMaterial({
                color: '#c9cfd3',
                metalness: 0.75,
                roughness: 0.32,
            }),
            steel: new THREE.MeshStandardMaterial({
                color: '#c4c9cd',
                metalness: 0.85,
                roughness: 0.28,
            }),
            darkSteel: new THREE.MeshStandardMaterial({
                color: '#4a5157',
                metalness: 0.35,
                roughness: 0.5,
            }),
            laminate: new THREE.MeshStandardMaterial({ color: '#e6e7e1', roughness: 0.6 }),
            laminateDoor: new THREE.MeshStandardMaterial({ color: '#f2f2ed', roughness: 0.5 }),
            glass: new THREE.MeshPhysicalMaterial({
                color: '#dceef2',
                roughness: 0.04,
                metalness: 0,
                transparent: true,
                opacity: 0.14,
                depthWrite: false,
                envMapIntensity: 1.2,
            }),
            labGlass: new THREE.MeshPhysicalMaterial({
                color: '#e8f4f4',
                roughness: 0.06,
                metalness: 0,
                transparent: true,
                opacity: 0.32,
                depthWrite: false,
                envMapIntensity: 1.4,
            }),
            rubber: new THREE.MeshStandardMaterial({ color: '#2b2f33', roughness: 0.85 }),
        };
        return {
            ...materials,
            dispose: () => Object.values(materials).forEach((material) => material.dispose()),
        };
    });
}

/* ------------------------------------------------------------------ shell */

function Floor() {
    const map = useDisposable(() => {
        const texture = createFloorTexture(LAB_ROOM.seed);
        texture.repeat.set(ROOM_W / 1.2, ROOM_D / 1.2);
        return texture;
    });
    return (
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[ROOM_CX, 0, ROOM_CZ]} receiveShadow>
            <planeGeometry args={[ROOM_W, ROOM_D]} />
            <meshStandardMaterial map={map} roughness={0.55} metalness={0} />
        </mesh>
    );
}

function Ceiling({ materials }: { materials: RoomMaterials }) {
    const panels: Array<[number, number]> = [
        [-1.6, -1.6],
        [1.6, -1.6],
        [-1.6, 0.9],
        [1.6, 0.9],
    ];
    return (
        <group name="ceiling">
            <mesh rotation={[Math.PI / 2, 0, 0]} position={[ROOM_CX, ceilingY, ROOM_CZ]}>
                <planeGeometry args={[ROOM_W, ROOM_D]} />
                <meshStandardMaterial color="#f3f4f0" roughness={0.95} />
            </mesh>
            {panels.map(([x, z]) => (
                <group key={`${x}:${z}`} position={[x, ceilingY, z]}>
                    {/* Surface-mounted LED panel: top touches the ceiling, the
                        downward face (box face 3) is the lit diffuser. */}
                    <mesh position={[0, -0.015, 0]}>
                        <boxGeometry args={[1.24, 0.03, 0.64]} />
                        <primitive object={materials.aluminium} attach="material-0" />
                        <primitive object={materials.aluminium} attach="material-1" />
                        <primitive object={materials.aluminium} attach="material-2" />
                        <meshBasicMaterial attach="material-3" color="#fbfdff" toneMapped={false} />
                        <primitive object={materials.aluminium} attach="material-4" />
                        <primitive object={materials.aluminium} attach="material-5" />
                    </mesh>
                </group>
            ))}
        </group>
    );
}

function WindowWall({ materials }: { materials: RoomMaterials }) {
    const { sillY, headY, width, centersZ } = LAB_ROOM.window;
    const outer = maxX + T;
    const pieces: Array<[Vec3, Vec3]> = [
        [
            [maxX, 0, minZ - T],
            [outer, sillY, maxZ + T],
        ],
        [
            [maxX, headY, minZ - T],
            [outer, ceilingY, maxZ + T],
        ],
    ];
    const edges = [minZ - T, ...centersZ.flatMap((z) => [z - width / 2, z + width / 2]), maxZ + T];
    for (let i = 0; i < edges.length; i += 2)
        pieces.push([
            [maxX, sillY, edges[i]],
            [outer, headY, edges[i + 1]],
        ]);
    const midX = maxX + T / 2;
    const profile = 0.05;
    const frameDepth = 0.06;
    return (
        <group name="window-wall">
            {pieces.map(([from, to], index) => (
                <Block key={index} from={from} to={to} material={materials.wall} />
            ))}
            {centersZ.map((z) => {
                const z0 = z - width / 2;
                const z1 = z + width / 2;
                const x0 = midX - frameDepth / 2;
                const x1 = midX + frameDepth / 2;
                return (
                    <group key={z} name="window">
                        <Block
                            from={[x0, sillY, z0]}
                            to={[x1, sillY + profile, z1]}
                            material={materials.aluminium}
                        />
                        <Block
                            from={[x0, headY - profile, z0]}
                            to={[x1, headY, z1]}
                            material={materials.aluminium}
                        />
                        <Block
                            from={[x0, sillY + profile, z0]}
                            to={[x1, headY - profile, z0 + profile]}
                            material={materials.aluminium}
                        />
                        <Block
                            from={[x0, sillY + profile, z1 - profile]}
                            to={[x1, headY - profile, z1]}
                            material={materials.aluminium}
                        />
                        <Block
                            from={[x0, sillY + profile, z - profile / 2]}
                            to={[x1, headY - profile, z + profile / 2]}
                            material={materials.aluminium}
                        />
                        {[
                            [z0 + profile, z - profile / 2],
                            [z + profile / 2, z1 - profile],
                        ].map(([a, b]) => (
                            <mesh
                                key={a}
                                position={[midX, (sillY + headY) / 2, (a + b) / 2]}
                                material={materials.glass}
                            >
                                <boxGeometry args={[0.006, headY - sillY - 2 * profile, b - a]} />
                            </mesh>
                        ))}
                        {/* Interior sill rests on the wall band and stops short of the frame. */}
                        <RoundedBox
                            args={[x0 - 0.002 - (maxX - 0.12), 0.025, width + 0.12]}
                            radius={0.006}
                            position={[(x0 - 0.002 + maxX - 0.12) / 2, sillY + 0.0125, z]}
                            receiveShadow
                            castShadow
                            material={materials.laminateDoor}
                        />
                    </group>
                );
            })}
        </group>
    );
}

function OutdoorBackdrop() {
    const map = useDisposable(() => createOutdoorTexture(LAB_ROOM.seed));
    return (
        <mesh position={[maxX + 5.5, 2.2, ROOM_CZ]} rotation={[0, -Math.PI / 2, 0]}>
            <planeGeometry args={[30, 15]} />
            <meshBasicMaterial map={map} toneMapped={false} />
        </mesh>
    );
}

function Walls({ materials }: { materials: RoomMaterials }) {
    const door = { z0: 2.3, z1: 3.25, height: 2.1 };
    return (
        <group name="walls">
            {/* Back wall (-Z) and front wall (+Z). */}
            <Block
                from={[minX - T, 0, minZ - T]}
                to={[maxX, ceilingY, minZ]}
                material={materials.accentWall}
            />
            <Block
                from={[minX - T, 0, maxZ]}
                to={[maxX, ceilingY, maxZ + T]}
                material={materials.wall}
            />
            {/* Left wall with a real door opening. */}
            <Block
                from={[minX - T, 0, minZ]}
                to={[minX, ceilingY, door.z0]}
                material={materials.wall}
            />
            <Block
                from={[minX - T, 0, door.z1]}
                to={[minX, ceilingY, maxZ]}
                material={materials.wall}
            />
            <Block
                from={[minX - T, door.height, door.z0]}
                to={[minX, ceilingY, door.z1]}
                material={materials.wall}
            />
            <Door materials={materials} {...door} />
            {/* Skirting boards sit on the floor against each interior face. */}
            <Block
                from={[minX, 0, minZ]}
                to={[maxX, 0.09, minZ + 0.012]}
                material={materials.skirting}
            />
            <Block
                from={[minX, 0, maxZ - 0.012]}
                to={[maxX, 0.09, maxZ]}
                material={materials.skirting}
            />
            <Block
                from={[maxX - 0.012, 0, minZ]}
                to={[maxX, 0.09, maxZ]}
                material={materials.skirting}
            />
            <Block
                from={[minX, 0, minZ]}
                to={[minX + 0.012, 0.09, door.z0]}
                material={materials.skirting}
            />
            <Block
                from={[minX, 0, door.z1]}
                to={[minX + 0.012, 0.09, maxZ]}
                material={materials.skirting}
            />
        </group>
    );
}

function Door({
    materials,
    z0,
    z1,
    height,
}: {
    materials: RoomMaterials;
    z0: number;
    z1: number;
    height: number;
}) {
    const casing = 0.07;
    return (
        <group name="door">
            <Block
                from={[minX - 0.05, 0, z0]}
                to={[minX - 0.01, height, z1]}
                material={materials.laminateDoor}
                castShadow
            />
            <Block
                from={[minX, 0, z0 - casing]}
                to={[minX + 0.018, height + casing, z0]}
                material={materials.skirting}
            />
            <Block
                from={[minX, 0, z1]}
                to={[minX + 0.018, height + casing, z1 + casing]}
                material={materials.skirting}
            />
            <Block
                from={[minX, height, z0]}
                to={[minX + 0.018, height + casing, z1]}
                material={materials.skirting}
            />
            {/* Lever handle: rose on the leaf, lever parallel to the leaf. */}
            <mesh
                position={[minX - 0.002, 1.02, z1 - 0.08]}
                rotation={[0, 0, Math.PI / 2]}
                material={materials.steel}
            >
                <cylinderGeometry args={[0.025, 0.025, 0.016, 24]} />
            </mesh>
            <RoundedBox
                args={[0.02, 0.02, 0.13]}
                radius={0.008}
                position={[minX + 0.035, 1.02, z1 - 0.125]}
                material={materials.steel}
            />
            <mesh
                position={[minX + 0.02, 1.02, z1 - 0.08]}
                rotation={[0, 0, Math.PI / 2]}
                material={materials.steel}
            >
                <cylinderGeometry args={[0.008, 0.008, 0.04, 12]} />
            </mesh>
        </group>
    );
}

/* -------------------------------------------------------------- furniture */

type GlassKind = keyof typeof GLASSWARE_PROFILES;
const LIQUIDS = ['#9cc4d6', '#b9cf93', '#d8c08a', '#c7a8c9', '#a8d0bf'];

function Glassware({
    kind,
    position,
    scale = 1,
    liquid,
    fill = 0.45,
    material,
}: {
    kind: GlassKind;
    position: Vec3;
    scale?: number;
    liquid?: string;
    fill?: number;
    material: THREE.Material;
}) {
    const glass = useDisposable(() => lathe(GLASSWARE_PROFILES[kind], 28), kind);
    const profile = GLASSWARE_PROFILES[kind];
    const height = Math.max(...profile.map(([, y]) => y));
    const innerRadius = kind === 'flask' ? 0.044 : kind === 'bottle' ? 0.036 : 0.032;
    const liquidHeight = (kind === 'flask' ? 0.05 : height * 0.85) * fill;
    return (
        <group position={position} scale={scale}>
            <mesh geometry={glass} material={material} castShadow />
            {liquid && (
                <mesh position={[0, 0.005 + liquidHeight / 2, 0]}>
                    <cylinderGeometry
                        args={[
                            kind === 'flask' ? innerRadius - liquidHeight * 0.3 : innerRadius,
                            innerRadius,
                            liquidHeight,
                            24,
                        ]}
                    />
                    <meshStandardMaterial
                        color={liquid}
                        roughness={0.2}
                        transparent
                        opacity={0.7}
                    />
                </mesh>
            )}
            {kind === 'bottle' && (
                <mesh position={[0, 0.146 + 0.011, 0]} castShadow>
                    <cylinderGeometry args={[0.0165, 0.0165, 0.022, 20]} />
                    <meshStandardMaterial color="#3d4a5c" roughness={0.5} />
                </mesh>
            )}
        </group>
    );
}

/** Row of glassware standing on a support surface at height y (local). */
function GlasswareRow({
    seed,
    count,
    y,
    z,
    from,
    to,
    material,
}: {
    seed: number;
    count: number;
    y: number;
    z: number;
    from: number;
    to: number;
    material: THREE.Material;
}) {
    const items = useMemo(() => {
        const random = seededRandom(seed);
        const kinds: GlassKind[] = ['bottle', 'flask', 'beaker'];
        return Array.from({ length: count }, (_, i) => ({
            kind: kinds[Math.floor(random() * kinds.length)],
            x: from + ((to - from) * (i + 0.5)) / count + (random() - 0.5) * 0.04,
            z: z + (random() - 0.5) * 0.06,
            scale: 0.85 + random() * 0.3,
            liquid: random() < 0.75 ? LIQUIDS[Math.floor(random() * LIQUIDS.length)] : undefined,
            fill: 0.3 + random() * 0.5,
        }));
    }, [seed, count, z, from, to]);
    return (
        <>
            {items.map((item, index) => (
                <Glassware
                    key={index}
                    kind={item.kind}
                    position={[item.x, y, item.z]}
                    scale={item.scale}
                    liquid={item.liquid}
                    fill={item.fill}
                    material={material}
                />
            ))}
        </>
    );
}

/** 1.0 × 2.1 × 0.45 m cabinet: solid lower doors, glazed upper section. */
function StorageCabinet({
    x,
    seed,
    materials,
}: {
    x: number;
    seed: number;
    materials: RoomMaterials;
}) {
    const w = 1.0;
    const d = 0.45;
    const h = 2.1;
    const t = 0.018;
    const plinth = 0.08;
    const divider = 0.9;
    const shelves = [1.3, 1.69];
    const front = d / 2;
    const doorZ = front + 0.0095;
    return (
        <group name="storage-cabinet" position={[x, 0, minZ + d / 2]}>
            <Block
                from={[-w / 2 + 0.03, 0, -d / 2 + 0.02]}
                to={[w / 2 - 0.03, plinth, front - 0.04]}
                material={materials.darkSteel}
            />
            <Block
                from={[-w / 2, plinth, -d / 2]}
                to={[-w / 2 + t, h, front]}
                material={materials.laminate}
                castShadow
            />
            <Block
                from={[w / 2 - t, plinth, -d / 2]}
                to={[w / 2, h, front]}
                material={materials.laminate}
                castShadow
            />
            <Block
                from={[-w / 2 + t, h - t, -d / 2]}
                to={[w / 2 - t, h, front]}
                material={materials.laminate}
            />
            <Block
                from={[-w / 2 + t, plinth, -d / 2]}
                to={[w / 2 - t, plinth + t, front]}
                material={materials.laminate}
            />
            <Block
                from={[-w / 2 + t, plinth, -d / 2]}
                to={[w / 2 - t, h - t, -d / 2 + 0.008]}
                material={materials.accentWall}
            />
            <Block
                from={[-w / 2 + t, divider - t, -d / 2 + 0.008]}
                to={[w / 2 - t, divider, front]}
                material={materials.laminate}
            />
            {shelves.map((y) => (
                <Block
                    key={y}
                    from={[-w / 2 + t, y - 0.016, -d / 2 + 0.008]}
                    to={[w / 2 - t, y, front - 0.03]}
                    material={materials.laminate}
                />
            ))}
            {[divider, ...shelves].map((y, row) => (
                <GlasswareRow
                    key={y}
                    seed={seed + row * 13}
                    count={5}
                    y={y}
                    z={-0.04}
                    from={-w / 2 + 0.08}
                    to={w / 2 - 0.08}
                    material={materials.labGlass}
                />
            ))}
            {/* Lower solid doors with bar pulls. */}
            {[-1, 1].map((side) => (
                <group key={side}>
                    <RoundedBox
                        args={[w / 2 - 0.006, divider - plinth - 0.012, 0.019]}
                        radius={0.004}
                        position={[side * (w / 4), (plinth + divider) / 2, doorZ]}
                        material={materials.laminateDoor}
                        castShadow
                    />
                    <RoundedBox
                        args={[0.014, 0.16, 0.022]}
                        radius={0.006}
                        position={[side * 0.045, divider - 0.14, doorZ + 0.02]}
                        material={materials.steel}
                    />
                </group>
            ))}
            {/* Upper glazed doors: frame rails with a glass pane between. */}
            {[-1, 1].map((side) => {
                const cx = side * (w / 4);
                const dw = w / 2 - 0.006;
                const y0 = divider + 0.004;
                const y1 = h - 0.004;
                const rail = 0.045;
                return (
                    <group key={`g${side}`}>
                        <Block
                            from={[cx - dw / 2, y0, doorZ - 0.0095]}
                            to={[cx + dw / 2, y0 + rail, doorZ + 0.0095]}
                            material={materials.laminateDoor}
                        />
                        <Block
                            from={[cx - dw / 2, y1 - rail, doorZ - 0.0095]}
                            to={[cx + dw / 2, y1, doorZ + 0.0095]}
                            material={materials.laminateDoor}
                        />
                        <Block
                            from={[cx - dw / 2, y0 + rail, doorZ - 0.0095]}
                            to={[cx - dw / 2 + rail, y1 - rail, doorZ + 0.0095]}
                            material={materials.laminateDoor}
                        />
                        <Block
                            from={[cx + dw / 2 - rail, y0 + rail, doorZ - 0.0095]}
                            to={[cx + dw / 2, y1 - rail, doorZ + 0.0095]}
                            material={materials.laminateDoor}
                        />
                        <mesh position={[cx, (y0 + y1) / 2, doorZ]} material={materials.glass}>
                            <boxGeometry args={[dw - 2 * rail, y1 - y0 - 2 * rail, 0.005]} />
                        </mesh>
                        <RoundedBox
                            args={[0.014, 0.14, 0.022]}
                            radius={0.006}
                            position={[side * 0.045, y0 + 0.16, doorZ + 0.02]}
                            material={materials.steel}
                        />
                    </group>
                );
            })}
        </group>
    );
}

function Whiteboard({ materials }: { materials: RoomMaterials }) {
    const { locale } = useLocale();
    const map = useDisposable(() => createWhiteboardTexture(locale), locale);
    const width = 2.2;
    const height = 1.1;
    const cx = 1.05;
    const cy = 1.55;
    const board = 0.015;
    const frame = 0.028;
    return (
        <group name="whiteboard" position={[cx, cy, minZ]}>
            <mesh position={[0, 0, board / 2]} receiveShadow>
                <boxGeometry args={[width - 2 * frame, height - 2 * frame, board]} />
                <meshStandardMaterial attach="material-0" color="#e9eceb" />
                <meshStandardMaterial attach="material-1" color="#e9eceb" />
                <meshStandardMaterial attach="material-2" color="#e9eceb" />
                <meshStandardMaterial attach="material-3" color="#e9eceb" />
                <meshStandardMaterial attach="material-4" map={map} roughness={0.22} />
                <meshStandardMaterial attach="material-5" color="#e9eceb" />
            </mesh>
            {/* Aluminium frame rails proud of the board face. */}
            <Block
                from={[-width / 2, height / 2 - frame, 0]}
                to={[width / 2, height / 2, board + 0.006]}
                material={materials.aluminium}
            />
            <Block
                from={[-width / 2, -height / 2, 0]}
                to={[width / 2, -height / 2 + frame, board + 0.006]}
                material={materials.aluminium}
            />
            <Block
                from={[-width / 2, -height / 2 + frame, 0]}
                to={[-width / 2 + frame, height / 2 - frame, board + 0.006]}
                material={materials.aluminium}
            />
            <Block
                from={[width / 2 - frame, -height / 2 + frame, 0]}
                to={[width / 2, height / 2 - frame, board + 0.006]}
                material={materials.aluminium}
            />
            {/* Marker tray under the frame, with markers resting on it. */}
            <Block
                from={[-0.6, -height / 2 - 0.02, 0]}
                to={[0.6, -height / 2, 0.07]}
                material={materials.aluminium}
            />
            {[
                [-0.3, '#1f4f8f'],
                [-0.18, '#9c2a2a'],
                [-0.06, '#20262c'],
            ].map(([x, color]) => (
                <mesh
                    key={x as number}
                    position={[x as number, -height / 2 + 0.009, 0.04]}
                    rotation={[0, 0, Math.PI / 2]}
                    castShadow
                >
                    <cylinderGeometry args={[0.009, 0.009, 0.13, 12]} />
                    <meshStandardMaterial color={color as string} roughness={0.45} />
                </mesh>
            ))}
            <RoundedBox
                args={[0.15, 0.03, 0.05]}
                radius={0.008}
                position={[0.25, -height / 2 + 0.015, 0.037]}
                castShadow
            >
                <meshStandardMaterial color="#2d3b4a" roughness={0.8} />
            </RoundedBox>
        </group>
    );
}

function WallClock({ materials }: { materials: RoomMaterials }) {
    const map = useDisposable(() => createClockTexture());
    const rim = useDisposable(() =>
        lathe(
            [
                [0.15, 0],
                [0.165, 0],
                [0.17, 0.02],
                [0.165, 0.045],
                [0.152, 0.045],
                [0.15, 0.04],
            ],
            48,
        ),
    );
    return (
        <group name="wall-clock" position={[-1.25, 2.45, minZ]}>
            <mesh
                geometry={rim}
                rotation={[Math.PI / 2, 0, 0]}
                material={materials.darkSteel}
                castShadow
            />
            <Block
                from={[-0.15, -0.15, 0]}
                to={[0.15, 0.15, 0.012]}
                material={materials.laminate}
            />
            <mesh position={[0, 0, 0.014]}>
                <circleGeometry args={[0.15, 48]} />
                <meshStandardMaterial map={map} roughness={0.6} />
            </mesh>
            <mesh position={[0, 0, 0.038]} material={materials.glass}>
                <circleGeometry args={[0.152, 48]} />
            </mesh>
        </group>
    );
}

function SafetyPoster() {
    const { locale } = useLocale();
    const map = useDisposable(() => createSafetyPosterTexture(locale), locale);
    return (
        <mesh position={[minX + 0.005, 1.55, -0.6]} castShadow receiveShadow>
            <boxGeometry args={[0.01, 0.84, 0.6]} />
            <meshStandardMaterial attach="material-0" map={map} roughness={0.7} />
            <meshStandardMaterial attach="material-1" color="#f3f2ea" />
            <meshStandardMaterial attach="material-2" color="#f3f2ea" />
            <meshStandardMaterial attach="material-3" color="#f3f2ea" />
            <meshStandardMaterial attach="material-4" color="#f3f2ea" />
            <meshStandardMaterial attach="material-5" color="#f3f2ea" />
        </mesh>
    );
}

function FireExtinguisher({ materials }: { materials: RoomMaterials }) {
    const body = useDisposable(() =>
        lathe(
            [
                [0, 0],
                [0.068, 0],
                [0.075, 0.012],
                [0.075, 0.42],
                [0.06, 0.47],
                [0.022, 0.49],
                [0, 0.49],
            ],
            32,
        ),
    );
    const hose = useDisposable(() => {
        const curve = new THREE.CatmullRomCurve3([
            new THREE.Vector3(0.03, 0.52, 0.02),
            new THREE.Vector3(0.09, 0.45, 0.04),
            new THREE.Vector3(0.1, 0.2, 0.03),
            new THREE.Vector3(0.08, 0.1, 0.02),
        ]);
        return new THREE.TubeGeometry(curve, 24, 0.008, 8, false);
    });
    const bottom = 0.32;
    return (
        // Hangs on a wall bracket; its back touches the bracket strap.
        <group
            name="fire-extinguisher"
            position={[minX + 0.095, bottom, 1.9]}
            rotation={[0, Math.PI / 2, 0]}
        >
            <mesh geometry={body} castShadow>
                <meshStandardMaterial color="#b3261e" roughness={0.35} metalness={0.2} />
            </mesh>
            <mesh position={[0, 0.51, 0]} material={materials.darkSteel} castShadow>
                <cylinderGeometry args={[0.022, 0.026, 0.05, 16]} />
            </mesh>
            <RoundedBox
                args={[0.11, 0.014, 0.03]}
                radius={0.005}
                position={[0.03, 0.54, 0]}
                material={materials.darkSteel}
            />
            <mesh geometry={hose} material={materials.rubber} />
            <Block
                from={[-0.03, 0.34, -0.095]}
                to={[0.03, 0.4, -0.075]}
                material={materials.steel}
            />
        </group>
    );
}

function SideCounter({ materials }: { materials: RoomMaterials }) {
    const wood = useDisposable(() =>
        fitSlabTexture(createWoodTexture(LAB_ROOM.seed + 3, 3), 0.62, 1.7),
    );
    const top = useDisposable(() => createRoundedSlab(0.62, 1.7, 0.03, 0.01, 0.003));
    const x0 = maxX - 0.6;
    const z0 = minZ + 0.06;
    const z1 = z0 + 1.66;
    const topY = 0.9;
    const cx = maxX - 0.31;
    const cz = (z0 + z1) / 2;
    return (
        <group name="side-counter">
            <Block
                from={[x0 + 0.04, 0, z0 + 0.02]}
                to={[maxX - 0.02, 0.08, z1 - 0.02]}
                material={materials.darkSteel}
            />
            <Block
                from={[x0, 0.08, z0]}
                to={[maxX - 0.02, topY - 0.03, z1]}
                material={materials.laminate}
                castShadow
            />
            {[0, 1, 2].map((i) => {
                const a = z0 + 0.005 + (i * (z1 - z0 - 0.01)) / 3;
                const b = z0 + 0.005 + ((i + 1) * (z1 - z0 - 0.01)) / 3 - 0.006;
                return (
                    <group key={i}>
                        <Block
                            from={[x0 - 0.019, 0.09, a]}
                            to={[x0, topY - 0.04, b]}
                            material={materials.laminateDoor}
                        />
                        <RoundedBox
                            args={[0.022, 0.014, 0.14]}
                            radius={0.006}
                            position={[x0 - 0.03, topY - 0.1, (a + b) / 2]}
                            material={materials.steel}
                        />
                    </group>
                );
            })}
            <mesh geometry={top} position={[cx, topY - 0.03, cz]} castShadow receiveShadow>
                <meshStandardMaterial map={wood} roughness={0.5} />
            </mesh>
            <group position={[cx, topY, cz]} rotation={[0, Math.PI / 2, 0]}>
                <GlasswareRow
                    seed={91}
                    count={6}
                    y={0}
                    z={0.05}
                    from={-0.7}
                    to={0.7}
                    material={materials.labGlass}
                />
            </group>
        </group>
    );
}

function Stool({ position, materials }: { position: Vec3; materials: RoomMaterials }) {
    const seatTop = 0.62;
    const seatT = 0.045;
    const legs = useMemo(
        () =>
            [0, 1, 2, 3].map((i) => {
                const a = Math.PI / 4 + (i * Math.PI) / 2;
                const foot = new THREE.Vector3(Math.cos(a) * 0.2, 0.012, Math.sin(a) * 0.2);
                const top = new THREE.Vector3(
                    Math.cos(a) * 0.11,
                    seatTop - seatT,
                    Math.sin(a) * 0.11,
                );
                const dir = top.clone().sub(foot);
                return {
                    position: foot.clone().add(top).multiplyScalar(0.5),
                    quaternion: new THREE.Quaternion().setFromUnitVectors(
                        new THREE.Vector3(0, 1, 0),
                        dir.clone().normalize(),
                    ),
                    length: dir.length(),
                    foot,
                };
            }),
        [],
    );
    const ringY = 0.24;
    const ringRadius = 0.2 - ((0.2 - 0.11) * (ringY - 0.012)) / (seatTop - seatT - 0.012);
    return (
        <group name="stool" position={position}>
            <mesh position={[0, seatTop - seatT / 2, 0]} castShadow receiveShadow>
                <cylinderGeometry args={[0.17, 0.165, seatT, 36]} />
                <meshStandardMaterial color="#b88a5a" roughness={0.55} />
            </mesh>
            {legs.map((leg, index) => (
                <group key={index}>
                    <mesh
                        position={leg.position}
                        quaternion={leg.quaternion}
                        material={materials.steel}
                        castShadow
                    >
                        <cylinderGeometry args={[0.011, 0.011, leg.length, 12]} />
                    </mesh>
                    <mesh position={[leg.foot.x, 0.006, leg.foot.z]} material={materials.rubber}>
                        <cylinderGeometry args={[0.014, 0.014, 0.012, 12]} />
                    </mesh>
                </group>
            ))}
            <mesh
                position={[0, ringY, 0]}
                rotation={[Math.PI / 2, 0, 0]}
                material={materials.steel}
            >
                <torusGeometry args={[ringRadius, 0.008, 8, 40]} />
            </mesh>
        </group>
    );
}

/** Student bench: bevelled laminated-oak top on a powder-coated steel frame. */
function Bench({ materials }: { materials: RoomMaterials }) {
    const { width, depth, topY, topThickness, apronHeight, apronInset, legSize, legInset } =
        LAB_BENCH;
    const map = useDisposable(() => fitSlabTexture(createWoodTexture(LAB_ROOM.seed), width, depth));
    const top = useDisposable(() => createRoundedSlab(width, depth, topThickness, 0.014, 0.004));
    const under = topY - topThickness;
    const legX = width / 2 - legInset;
    const legZ = depth / 2 - legInset;
    const rail = 0.025;
    const railX = width / 2 - apronInset;
    const railZ = depth / 2 - apronInset;
    const stretcherY = 0.15;
    const foot = 0.012;
    return (
        <group name="experiment-bench" position={[LAB_BENCH.centerX, 0, LAB_BENCH.centerZ]}>
            <mesh geometry={top} position={[0, under, 0]} castShadow receiveShadow>
                <meshStandardMaterial map={map} bumpMap={map} bumpScale={0.6} roughness={0.48} />
            </mesh>
            {/* Apron rails hang from the underside of the top. */}
            <Block
                from={[-railX, under - apronHeight, railZ - rail]}
                to={[railX, under, railZ]}
                material={materials.darkSteel}
                castShadow
            />
            <Block
                from={[-railX, under - apronHeight, -railZ]}
                to={[railX, under, -railZ + rail]}
                material={materials.darkSteel}
                castShadow
            />
            <Block
                from={[-railX, under - apronHeight, -railZ]}
                to={[-railX + rail, under, railZ]}
                material={materials.darkSteel}
            />
            <Block
                from={[railX - rail, under - apronHeight, -railZ]}
                to={[railX, under, railZ]}
                material={materials.darkSteel}
            />
            {[-1, 1].flatMap((sx) =>
                [-1, 1].map((sz) => (
                    <group key={`${sx}${sz}`}>
                        <Block
                            from={[sx * legX - legSize / 2, foot, sz * legZ - legSize / 2]}
                            to={[sx * legX + legSize / 2, under, sz * legZ + legSize / 2]}
                            material={materials.darkSteel}
                            castShadow
                        />
                        <mesh
                            position={[sx * legX, foot / 2, sz * legZ]}
                            material={materials.rubber}
                        >
                            <cylinderGeometry args={[0.02, 0.022, foot, 16]} />
                        </mesh>
                    </group>
                )),
            )}
            {/* Side stretchers and one rear stretcher keep the front open for knees. */}
            {[-1, 1].map((sx) => (
                <Block
                    key={sx}
                    from={[sx * legX - 0.012, stretcherY - 0.015, -legZ]}
                    to={[sx * legX + 0.012, stretcherY + 0.015, legZ]}
                    material={materials.darkSteel}
                />
            ))}
            <Block
                from={[-legX, stretcherY - 0.015, -legZ - 0.012]}
                to={[legX, stretcherY + 0.015, -legZ + 0.012]}
                material={materials.darkSteel}
            />
        </group>
    );
}

function LaboratoryRoom() {
    const materials = useRoomMaterials();
    return (
        <group name="laboratory-room">
            <Floor />
            <Ceiling materials={materials} />
            <Walls materials={materials} />
            <WindowWall materials={materials} />
            <OutdoorBackdrop />
            <StorageCabinet x={minX + 0.6} seed={11} materials={materials} />
            <StorageCabinet x={minX + 1.65} seed={29} materials={materials} />
            <Whiteboard materials={materials} />
            <WallClock materials={materials} />
            <SafetyPoster />
            <FireExtinguisher materials={materials} />
            <SideCounter materials={materials} />
            <Bench materials={materials} />
            <Stool position={[-0.45, 0, -0.78]} materials={materials} />
            <Stool position={[0.5, 0, -0.82]} materials={materials} />
        </group>
    );
}

// Static apparatus: skip re-rendering when the scene re-renders for a new
// simulation snapshot (SCRUM-33).
export default memo(LaboratoryRoom);
