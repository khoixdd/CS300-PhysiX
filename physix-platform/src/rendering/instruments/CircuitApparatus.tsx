import { RoundedBox } from '@react-three/drei';
import { type ThreeEvent, useFrame, useThree } from '@react-three/fiber';
import { type ReactNode, useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';

import {
    createHelixGeometry,
    createMeterHousingGeometry,
    createRoundedSlab,
    fitSlabTexture,
    lathe,
    meterFaceFrame,
} from '@/rendering/geometry/labGeometry';
import { useDisposable } from '@/rendering/hooks/useDisposable';
import {
    createLcdTexture,
    createMeterDialTexture,
    createPsuPanelTexture,
    createResistorBoardTexture,
    drawLcd,
    METER_SCALES,
    type MeterKind,
} from '@/rendering/materials/labTextures';
import { LAB_BENCH } from '@/rendering/scenes/labSceneConfig';
import {
    type DeviceId,
    METER_POSITIVE_SIDE,
    METER_SPEC,
    OHMS_DEVICES,
    PSU_SPEC,
    RESISTOR_SPEC,
    SWITCH_SPEC,
} from '@/rendering/scenes/ohmsLawLabConfig';

/**
 * Ohm's Law apparatus at school-kit proportions. Each device is built in its
 * own frame (origin at the footprint centre on the bench surface, front +Z)
 * and placed by OHMS_DEVICES; binding posts are drawn by the wire layer at
 * the shared terminal datums.
 */

function usePointerCursor(enabled = true) {
    useEffect(
        () => () => {
            document.body.style.cursor = '';
        },
        [],
    );
    return {
        onPointerOver: (event: ThreeEvent<PointerEvent>) => {
            if (!enabled) return;
            event.stopPropagation();
            document.body.style.cursor = 'pointer';
        },
        onPointerOut: () => {
            document.body.style.cursor = '';
        },
    };
}

function DevicePlacement({ device, children }: { device: DeviceId; children: ReactNode }) {
    const placement = OHMS_DEVICES[device];
    return (
        <group
            name={`device-${device}`}
            position={[placement.x, LAB_BENCH.topY, placement.z]}
            rotation={[0, placement.rotationY, 0]}
        >
            {children}
        </group>
    );
}

/** Thin brass bus strip lying on a board surface between two (x, z) points. */
function BusStrip({
    from,
    to,
    y,
    material,
}: {
    from: [number, number];
    to: [number, number];
    y: number;
    material: THREE.Material;
}) {
    const dx = to[0] - from[0];
    const dz = to[1] - from[1];
    const length = Math.hypot(dx, dz);
    return (
        <mesh
            position={[(from[0] + to[0]) / 2, y + 0.0006, (from[1] + to[1]) / 2]}
            rotation={[0, -Math.atan2(dz, dx), 0]}
            material={material}
        >
            <boxGeometry args={[length, 0.0012, 0.005]} />
        </mesh>
    );
}

function useApparatusMaterials() {
    const materials = useMemo(
        () => ({
            brass: new THREE.MeshStandardMaterial({
                // Lacquered brass: partly dielectric so diffuse key light keeps it golden.
                color: '#e2bd70',
                metalness: 0.65,
                roughness: 0.34,
            }),
            chrome: new THREE.MeshStandardMaterial({
                color: '#d9dde0',
                metalness: 0.95,
                roughness: 0.18,
            }),
            panelMetal: new THREE.MeshStandardMaterial({
                color: '#c7ccd1',
                metalness: 0.6,
                roughness: 0.4,
            }),
            bakelite: new THREE.MeshStandardMaterial({ color: '#1e2328', roughness: 0.42 }),
            rubber: new THREE.MeshStandardMaterial({ color: '#1f2226', roughness: 0.9 }),
            porcelain: new THREE.MeshPhysicalMaterial({
                color: '#f1ede3',
                roughness: 0.28,
                clearcoat: 0.6,
                clearcoatRoughness: 0.2,
            }),
            ceramic: new THREE.MeshStandardMaterial({ color: '#efe6d2', roughness: 0.65 }),
            glass: new THREE.MeshPhysicalMaterial({
                color: '#eef6f8',
                roughness: 0.03,
                transparent: true,
                opacity: 0.16,
                depthWrite: false,
                envMapIntensity: 1.5,
            }),
        }),
        [],
    );
    useEffect(
        () => () => Object.values(materials).forEach((material) => material.dispose()),
        [materials],
    );
    return materials;
}

/** Four bars framing a rectangular window, proud of the mounting face by `depth`. */
function Bezel({
    width,
    height,
    bar,
    depth,
    material,
}: {
    width: number;
    height: number;
    bar: number;
    depth: number;
    material: THREE.Material;
}) {
    const z = depth / 2;
    return (
        <>
            <mesh position={[0, height / 2 + bar / 2, z]} material={material}>
                <boxGeometry args={[width + 2 * bar, bar, depth]} />
            </mesh>
            <mesh position={[0, -height / 2 - bar / 2, z]} material={material}>
                <boxGeometry args={[width + 2 * bar, bar, depth]} />
            </mesh>
            <mesh position={[-width / 2 - bar / 2, 0, z]} material={material}>
                <boxGeometry args={[bar, height, depth]} />
            </mesh>
            <mesh position={[width / 2 + bar / 2, 0, z]} material={material}>
                <boxGeometry args={[bar, height, depth]} />
            </mesh>
        </>
    );
}

/* ------------------------------------------------------------ DC supply */

export function DcPowerSupply({
    voltage,
    active,
    onKnobClick,
}: {
    voltage: number;
    active: boolean;
    onKnobClick?: () => void;
}) {
    const materials = useApparatusMaterials();
    const panelMap = useDisposable(() => createPsuPanelTexture());
    const lcd = useDisposable(() => createLcdTexture());
    const invalidate = useThree((state) => state.invalidate);
    useEffect(() => {
        drawLcd(lcd, voltage, active);
        invalidate(); // the canvas texture changed without a prop change
    }, [lcd, voltage, active, invalidate]);
    const knob = useDisposable(() => {
        const { radius: r, depth: d } = PSU_SPEC.knob;
        const points: Array<[number, number]> = [
            [0, 0],
            [r, 0],
            [r, 0.004],
            [r * 0.9, 0.0055],
            [r * 0.9, d - 0.003],
            [r * 0.82, d],
            [0, d],
        ];
        return lathe(points, 30);
    });
    const cursor = usePointerCursor(Boolean(onKnobClick));
    const S = PSU_SPEC;
    const shellDepth = S.depth - S.panelThickness;
    const shellHeight = S.height - S.footHeight;
    const panelBottom = S.footHeight + 0.004;
    const panelTop = S.height - 0.004;
    const front = S.depth / 2;
    const knobAngle = -((-135 + (270 * Math.max(0, Math.min(12, voltage))) / 12) * Math.PI) / 180;
    const housing = useDisposable(
        () =>
            new THREE.MeshStandardMaterial({ color: '#3a4a5b', metalness: 0.35, roughness: 0.42 }),
    );
    return (
        <DevicePlacement device="psu">
            <RoundedBox
                args={[S.width, shellHeight, shellDepth]}
                radius={0.007}
                smoothness={3}
                position={[0, S.footHeight + shellHeight / 2, -S.panelThickness / 2]}
                material={housing}
                castShadow
                receiveShadow
            />
            {[-1, 1].flatMap((sx) =>
                [-1, 1].map((sz) => (
                    <mesh
                        key={`${sx}${sz}`}
                        position={[
                            sx * (S.width / 2 - 0.025),
                            S.footHeight / 2,
                            sz * (S.depth / 2 - 0.025),
                        ]}
                        material={materials.rubber}
                    >
                        <cylinderGeometry args={[0.011, 0.012, S.footHeight, 16]} />
                    </mesh>
                )),
            )}
            {/* Aluminium front panel; its printed face is box face 4 (+Z). */}
            <mesh
                position={[0, (panelBottom + panelTop) / 2, front - S.panelThickness / 2]}
                receiveShadow
            >
                <boxGeometry args={[S.width - 0.008, panelTop - panelBottom, S.panelThickness]} />
                <primitive object={materials.panelMetal} attach="material-0" />
                <primitive object={materials.panelMetal} attach="material-1" />
                <primitive object={materials.panelMetal} attach="material-2" />
                <primitive object={materials.panelMetal} attach="material-3" />
                <meshStandardMaterial
                    attach="material-4"
                    map={panelMap}
                    roughness={0.38}
                    metalness={0.35}
                />
                <primitive object={materials.panelMetal} attach="material-5" />
            </mesh>
            {/* Recessed LCD inside a moulded bezel. */}
            <group position={[S.display.x, S.display.y, front]}>
                <Bezel
                    width={S.display.width}
                    height={S.display.height}
                    bar={0.004}
                    depth={S.display.depth}
                    material={materials.bakelite}
                />
                <mesh position={[0, 0, 0.0008]}>
                    <boxGeometry args={[S.display.width, S.display.height, 0.0016]} />
                    <meshStandardMaterial attach="material-0" color="#0c1a14" />
                    <meshStandardMaterial attach="material-1" color="#0c1a14" />
                    <meshStandardMaterial attach="material-2" color="#0c1a14" />
                    <meshStandardMaterial attach="material-3" color="#0c1a14" />
                    <meshBasicMaterial attach="material-4" map={lcd} toneMapped={false} />
                    <meshStandardMaterial attach="material-5" color="#0c1a14" />
                </mesh>
            </group>
            {/* Voltage knob: clicking steps the supply (simulation owns the value). */}
            <group
                position={[S.knob.x, S.knob.y, front]}
                rotation={[0, 0, knobAngle]}
                onClick={(event) => {
                    event.stopPropagation();
                    onKnobClick?.();
                }}
                {...cursor}
            >
                <mesh
                    geometry={knob}
                    rotation={[Math.PI / 2, 0, 0]}
                    material={materials.bakelite}
                    castShadow
                />
                <mesh position={[0, S.knob.radius * 0.45, S.knob.depth]}>
                    <boxGeometry args={[0.0022, S.knob.radius * 0.7, 0.002]} />
                    <meshStandardMaterial color="#f2f2f2" roughness={0.4} />
                </mesh>
            </group>
            <RoundedBox
                args={[0.016, 0.01, 0.008]}
                radius={0.002}
                position={[S.powerSwitch.x, S.powerSwitch.y, front + 0.003]}
                rotation={[-0.18, 0, 0]}
            >
                <meshStandardMaterial color="#b3261e" roughness={0.4} />
            </RoundedBox>
            <mesh
                position={[S.outputLed.x, S.outputLed.y, front + 0.0012]}
                rotation={[Math.PI / 2, 0, 0]}
            >
                <cylinderGeometry args={[0.0028, 0.0028, 0.0024, 16]} />
                {/* Lit only by emissive intensity: toggling toneMapped would compile a
                    new shader program the first time the output turns on (SCRUM-33). */}
                <meshStandardMaterial
                    color={active ? '#5dff9a' : '#24452f'}
                    emissive={active ? '#3dff7a' : '#000000'}
                    emissiveIntensity={active ? 4 : 0}
                />
            </mesh>
        </DevicePlacement>
    );
}

/* ---------------------------------------------------------- knife switch */

export function KnifeSwitch({ closed, onToggle }: { closed: boolean; onToggle?: () => void }) {
    const materials = useApparatusMaterials();
    const S = SWITCH_SPEC;
    const base = useDisposable(() =>
        createRoundedSlab(S.width, S.depth, S.baseHeight, 0.006, 0.002),
    );
    const cursor = usePointerCursor(Boolean(onToggle));
    const bladeGroup = useRef<THREE.Group>(null);
    const placed = useRef(false);
    const target = closed ? 0 : S.openAngle;
    const invalidate = useThree((state) => state.invalidate);
    useEffect(() => {
        invalidate();
    }, [target, invalidate]);
    // The blade swings to its new state; the first frame places it directly.
    // Demand rendering: keep requesting frames until it settles, and cap the
    // step so the first frame after idle does not jump.
    useFrame((_, delta) => {
        const group = bladeGroup.current;
        if (!group) return;
        if (!placed.current) {
            group.rotation.z = target;
            placed.current = true;
            return;
        }
        const step = Math.min(delta, 1 / 30);
        group.rotation.z += (target - group.rotation.z) * (1 - Math.exp(-step * 14));
        if (Math.abs(target - group.rotation.z) > 1e-4) invalidate();
        else group.rotation.z = target;
    });
    const uprightH = S.pinY + 0.005 - S.baseHeight;
    return (
        <DevicePlacement device="switch">
            <group
                onClick={(event) => {
                    event.stopPropagation();
                    onToggle?.();
                }}
                {...cursor}
            >
                <mesh geometry={base} material={materials.porcelain} castShadow receiveShadow />
                {/* Hinge uprights with a pivot pin; spring jaw on the other side. */}
                {[-1, 1].map((side) => (
                    <group key={side}>
                        <mesh
                            position={[S.hingeX, S.baseHeight + uprightH / 2, side * 0.00285]}
                            material={materials.brass}
                            castShadow
                        >
                            <boxGeometry args={[0.009, uprightH, 0.0025]} />
                        </mesh>
                        <mesh
                            position={[S.jawX, S.baseHeight + 0.0105, side * 0.0029]}
                            rotation={[side * 0.08, 0, 0]}
                            material={materials.brass}
                            castShadow
                        >
                            <boxGeometry args={[0.011, 0.021, 0.0022]} />
                        </mesh>
                    </group>
                ))}
                <mesh
                    position={[S.hingeX, S.pinY, 0]}
                    rotation={[Math.PI / 2, 0, 0]}
                    material={materials.chrome}
                >
                    <cylinderGeometry args={[0.0016, 0.0016, 0.011, 12]} />
                </mesh>
                <BusStrip
                    from={[-S.postX, S.postZ]}
                    to={[S.hingeX, 0]}
                    y={S.baseHeight}
                    material={materials.brass}
                />
                <BusStrip
                    from={[S.postX, S.postZ]}
                    to={[S.jawX, 0]}
                    y={S.baseHeight}
                    material={materials.brass}
                />
                <group ref={bladeGroup} position={[S.hingeX, S.pinY, 0]}>
                    <mesh
                        position={[S.bladeLength / 2 - 0.004, 0, 0]}
                        material={materials.brass}
                        castShadow
                    >
                        <boxGeometry args={[S.bladeLength, 0.009, 0.003]} />
                    </mesh>
                    {/* Insulated handle stands up from the free end of the blade. */}
                    <mesh
                        position={[S.bladeLength - 0.009, 0.016, 0]}
                        material={materials.bakelite}
                        castShadow
                    >
                        <cylinderGeometry args={[0.0052, 0.006, 0.024, 16]} />
                    </mesh>
                    <mesh
                        position={[S.bladeLength - 0.009, 0.028, 0]}
                        material={materials.bakelite}
                    >
                        <sphereGeometry args={[0.0052, 16, 10]} />
                    </mesh>
                </group>
            </group>
        </DevicePlacement>
    );
}

/* -------------------------------------------------------- resistor board */

export function ResistorBoard({
    letter,
    resistanceLabel,
    materialLabel,
    nichrome,
    onSelect,
}: {
    letter: string;
    resistanceLabel: string;
    materialLabel: string;
    nichrome: boolean;
    onSelect?: () => void;
}) {
    const materials = useApparatusMaterials();
    const S = RESISTOR_SPEC;
    const slab = useDisposable(() =>
        createRoundedSlab(S.width, S.depth, S.baseHeight, 0.006, 0.002),
    );
    const label = useDisposable(
        () =>
            fitSlabTexture(
                createResistorBoardTexture(letter, resistanceLabel, materialLabel),
                S.width,
                S.depth,
            ),
        `${letter}|${resistanceLabel}|${materialLabel}`,
    );
    // Nichrome (Y) is wound from finer wire with more turns than constantan (X).
    const coil = useDisposable(
        () =>
            createHelixGeometry(
                S.tubeRadius + 0.0006,
                S.coilLength,
                nichrome ? 92 : 58,
                nichrome ? 0.00038 : 0.00052,
            ),
        nichrome,
    );
    const cursor = usePointerCursor(Boolean(onSelect));
    const capX = S.tubeLength / 2 - 0.003;
    const bracketX = capX;
    return (
        <DevicePlacement device="resistor">
            <mesh geometry={slab} castShadow receiveShadow>
                <meshStandardMaterial attach="material-0" map={label} roughness={0.55} />
                <meshStandardMaterial attach="material-1" color="#ddd5bf" roughness={0.6} />
            </mesh>
            {[-1, 1].map((side) => (
                <group key={side}>
                    <mesh
                        position={[side * bracketX, (S.baseHeight + S.tubeY) / 2, S.tubeZ]}
                        material={materials.brass}
                        castShadow
                    >
                        <boxGeometry args={[0.004, S.tubeY - S.baseHeight, 0.012]} />
                    </mesh>
                    <BusStrip
                        from={[side * bracketX, S.tubeZ]}
                        to={[side * S.postX, S.postZ]}
                        y={S.baseHeight}
                        material={materials.brass}
                    />
                </group>
            ))}
            <group
                position={[0, S.tubeY, S.tubeZ]}
                onClick={(event) => {
                    event.stopPropagation();
                    onSelect?.();
                }}
                {...cursor}
            >
                <mesh rotation={[0, 0, Math.PI / 2]} material={materials.ceramic} castShadow>
                    <cylinderGeometry
                        args={[S.tubeRadius, S.tubeRadius, S.tubeLength - 0.012, 28]}
                    />
                </mesh>
                {[-1, 1].map((side) => (
                    <mesh
                        key={side}
                        position={[side * capX, 0, 0]}
                        rotation={[0, 0, Math.PI / 2]}
                        material={materials.chrome}
                        castShadow
                    >
                        <cylinderGeometry
                            args={[S.tubeRadius + 0.0008, S.tubeRadius + 0.0008, 0.006, 28]}
                        />
                    </mesh>
                ))}
                <mesh geometry={coil} castShadow>
                    <meshStandardMaterial
                        color={nichrome ? '#9ea4a8' : '#c79f72'}
                        metalness={0.85}
                        roughness={0.32}
                    />
                </mesh>
            </group>
        </DevicePlacement>
    );
}

/* ------------------------------------------------------------ desk meter */

export function AnalogMeter({
    device,
    kind,
    value,
}: {
    device: Extract<DeviceId, 'ammeter' | 'voltmeter'>;
    kind: MeterKind;
    value: number;
}) {
    const materials = useApparatusMaterials();
    const housing = useDisposable(() => createMeterHousingGeometry());
    const dial = useDisposable(
        () => createMeterDialTexture(kind, METER_POSITIVE_SIDE[device]),
        `${kind}|${device}`,
    );
    const face = useMemo(() => meterFaceFrame(), []);
    const needle = useRef<THREE.Group>(null);
    const { max } = METER_SCALES[kind];
    const sweep = METER_SPEC.halfSweep;
    const targetAngle =
        value < 0 ? -sweep - 0.05 : value > max ? sweep + 0.04 : -sweep + (2 * sweep * value) / max;
    const invalidate = useThree((state) => state.invalidate);
    useEffect(() => {
        invalidate();
    }, [targetAngle, invalidate]);
    // Moving-coil movements are damped: ease toward the reading instead of snapping.
    // Demand rendering: request frames until the needle settles; cap the step so
    // the first frame after idle still animates.
    useFrame((_, delta) => {
        const group = needle.current;
        if (!group) return;
        const current = -group.rotation.z;
        const step = Math.min(delta, 1 / 30);
        const next = current + (targetAngle - current) * (1 - Math.exp(-step * 6));
        const settled = Math.abs(targetAngle - next) < 1e-4;
        group.rotation.z = -(settled ? targetAngle : next);
        if (!settled) invalidate();
    });
    const { width: dw, height: dh, pivotFromCenter } = METER_SPEC.dial;
    const bar = 0.006;
    const bodyMaterial = useMemo(
        () =>
            new THREE.MeshStandardMaterial({ color: '#2a3037', roughness: 0.42, metalness: 0.15 }),
        [],
    );
    useEffect(() => () => bodyMaterial.dispose(), [bodyMaterial]);
    return (
        <DevicePlacement device={device}>
            <mesh geometry={housing} material={bodyMaterial} castShadow receiveShadow />
            <group position={face.center} rotation={[face.tilt, 0, 0]}>
                <Bezel
                    width={dw}
                    height={dh}
                    bar={bar}
                    depth={0.004}
                    material={materials.bakelite}
                />
                <mesh position={[0, 0, 0.002]}>
                    <planeGeometry args={[dw, dh]} />
                    <meshStandardMaterial map={dial} roughness={0.5} />
                </mesh>
                <group
                    ref={needle}
                    position={[0, pivotFromCenter, 0.0028]}
                    rotation={[0, 0, sweep]}
                >
                    <mesh position={[0, 0.021, 0]}>
                        <boxGeometry args={[0.0009, 0.05, 0.0004]} />
                        <meshStandardMaterial color="#c62828" roughness={0.4} />
                    </mesh>
                    <mesh position={[0, -0.006, 0]}>
                        <boxGeometry args={[0.0028, 0.008, 0.0005]} />
                        <meshStandardMaterial color="#1b1f24" roughness={0.5} />
                    </mesh>
                </group>
                <mesh
                    position={[0, pivotFromCenter, 0.0032]}
                    rotation={[Math.PI / 2, 0, 0]}
                    material={materials.bakelite}
                >
                    <cylinderGeometry args={[0.0035, 0.0035, 0.0012, 18]} />
                </mesh>
                <mesh position={[0, 0, 0.0047]} material={materials.glass}>
                    <boxGeometry args={[dw + 2 * bar - 0.002, dh + 2 * bar - 0.002, 0.0012]} />
                </mesh>
                {/* Zero-adjust screw below the window. */}
                <mesh
                    position={[0, -(dh / 2 + bar) - 0.0028, 0.0006]}
                    rotation={[Math.PI / 2, 0, 0]}
                    material={materials.chrome}
                >
                    <cylinderGeometry args={[0.0022, 0.0022, 0.0012, 16]} />
                </mesh>
            </group>
        </DevicePlacement>
    );
}
