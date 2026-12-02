import { RoundedBox } from '@react-three/drei';
import { memo, useEffect, useMemo } from 'react';
import * as THREE from 'three';

import {
    createProtractorGeometry,
    createRoundedSlab,
    lathe,
} from '@/rendering/geometry/labGeometry';
import { useDisposable } from '@/rendering/hooks/useDisposable';
import { createMetreRuleTexture, createProtractorTexture } from '@/rendering/materials/labTextures';
import { LAB_BENCH, PENDULUM_RIG } from '@/rendering/scenes/labSceneConfig';

/**
 * Static pendulum apparatus: heavy retort stand, double boss head, arm,
 * suspension clamp with screw eye, protractor and a metre rule on the bench.
 * All parts are placed from PENDULUM_RIG datums; the moving string and bob
 * are drawn by the scene from the simulation state.
 */

const { pivot, rodX, rodZ, rodRadius, rodTopY, armY, armRadius, clampSize, base, bossOffset } =
    PENDULUM_RIG;
// Top edge overlaps the clamp's back face but stays below the arm's underside.
const PROTRACTOR_TOP = PENDULUM_RIG.armY - PENDULUM_RIG.armRadius - PENDULUM_RIG.pivot[1] - 0.0005;
const PROTRACTOR_THICKNESS = 0.002;

function useStandMaterials() {
    const materials = useMemo(
        () => ({
            castIron: new THREE.MeshStandardMaterial({
                color: '#34495b',
                metalness: 0.45,
                roughness: 0.48,
            }),
            stainless: new THREE.MeshStandardMaterial({
                color: '#dfe3e6',
                metalness: 0.92,
                roughness: 0.22,
            }),
            zinc: new THREE.MeshStandardMaterial({
                color: '#a3acb4',
                metalness: 0.7,
                roughness: 0.38,
            }),
            knob: new THREE.MeshStandardMaterial({ color: '#1d2329', roughness: 0.55 }),
            rubber: new THREE.MeshStandardMaterial({ color: '#202428', roughness: 0.9 }),
        }),
        [],
    );
    useEffect(
        () => () => Object.values(materials).forEach((material) => material.dispose()),
        [materials],
    );
    return materials;
}

function ThumbScrew({
    position,
    rotation,
    materials,
}: {
    position: [number, number, number];
    rotation: [number, number, number];
    materials: ReturnType<typeof useStandMaterials>;
}) {
    // Screw axis along +Y in its own frame, starting at the boss surface.
    return (
        <group position={position} rotation={rotation}>
            <mesh position={[0, 0.005, 0]} material={materials.stainless}>
                <cylinderGeometry args={[0.003, 0.003, 0.01, 12]} />
            </mesh>
            <mesh position={[0, 0.014, 0]} material={materials.knob} castShadow>
                <cylinderGeometry args={[0.0085, 0.0085, 0.009, 18]} />
            </mesh>
        </group>
    );
}

function RetortStandModel() {
    const materials = useStandMaterials();
    const slab = useDisposable(() =>
        createRoundedSlab(base.width, base.depth, base.thickness, 0.02, 0.004),
    );
    const rodLength = rodTopY - base.topY;
    const rod = useDisposable(() =>
        lathe(
            [
                [0, 0],
                [rodRadius, 0],
                [rodRadius, rodLength - 0.0015],
                [rodRadius - 0.0012, rodLength],
                [0, rodLength],
            ],
            24,
        ),
    );
    const slabY = LAB_BENCH.topY + base.footHeight;
    const bossW = bossOffset + 0.034;
    const bossCenterX = rodX + bossOffset / 2;
    const bossH = 0.034;
    const armX = pivot[0];
    const armStart = rodZ - 0.03;
    const armEnd = pivot[2] + clampSize[2] / 2 + 0.004;
    return (
        <group name="retort-stand">
            {/* Base rests on rubber feet on the bench top. */}
            <mesh
                geometry={slab}
                position={[rodX, slabY, base.centerZ]}
                material={materials.castIron}
                castShadow
                receiveShadow
            />
            {[-1, 1].flatMap((sx) =>
                [-1, 1].map((sz) => (
                    <mesh
                        key={`${sx}${sz}`}
                        position={[
                            rodX + sx * (base.width / 2 - 0.03),
                            LAB_BENCH.topY + base.footHeight / 2,
                            base.centerZ + sz * (base.depth / 2 - 0.035),
                        ]}
                        material={materials.rubber}
                    >
                        <cylinderGeometry args={[0.013, 0.013, base.footHeight, 16]} />
                    </mesh>
                )),
            )}
            {/* Threaded mounting boss, then the stainless rod. */}
            <mesh
                position={[rodX, base.topY + 0.009, rodZ]}
                material={materials.castIron}
                castShadow
            >
                <cylinderGeometry args={[0.0155, 0.018, 0.018, 28]} />
            </mesh>
            <mesh
                geometry={rod}
                position={[rodX, base.topY, rodZ]}
                material={materials.stainless}
                castShadow
            />

            {/* Double boss head: rod bore at rodX, arm bore offset to the pivot line. */}
            <RoundedBox
                args={[bossW, bossH, 0.03]}
                radius={0.004}
                position={[bossCenterX, armY, rodZ]}
                material={materials.zinc}
                castShadow
            />
            <ThumbScrew
                position={[rodX - 0.017, armY, rodZ]}
                rotation={[0, 0, Math.PI / 2]}
                materials={materials}
            />
            <ThumbScrew
                position={[armX, armY + bossH / 2, rodZ]}
                rotation={[0, 0, 0]}
                materials={materials}
            />
            {/* Arm runs forward (+Z) to the suspension clamp. */}
            <mesh
                position={[armX, armY, (armStart + armEnd) / 2]}
                rotation={[Math.PI / 2, 0, 0]}
                material={materials.stainless}
                castShadow
            >
                <cylinderGeometry args={[armRadius, armRadius, armEnd - armStart, 18]} />
            </mesh>
            <RoundedBox
                args={clampSize}
                radius={0.003}
                position={[armX, armY, pivot[2]]}
                material={materials.zinc}
                castShadow
            />
            <ThumbScrew
                position={[armX + clampSize[0] / 2, armY, pivot[2]]}
                rotation={[0, 0, -Math.PI / 2]}
                materials={materials}
            />
            {/* Screw eye: its lowest point is the suspension point. */}
            <mesh
                position={[pivot[0], pivot[1] + PENDULUM_RIG.hookLength / 2, pivot[2]]}
                material={materials.stainless}
            >
                <torusGeometry args={[PENDULUM_RIG.hookLength / 2, 0.0008, 8, 20]} />
            </mesh>
        </group>
    );
}

/** Acrylic protractor screwed to the back face of the suspension clamp. */
function ProtractorModel() {
    const geometry = useDisposable(() =>
        createProtractorGeometry(
            PENDULUM_RIG.protractorRadius,
            PROTRACTOR_TOP,
            PROTRACTOR_THICKNESS,
        ),
    );
    const map = useDisposable(() => {
        const texture = createProtractorTexture(PENDULUM_RIG.protractorRadius, PROTRACTOR_TOP);
        const width = PENDULUM_RIG.protractorRadius * 2;
        const height = PENDULUM_RIG.protractorRadius + PROTRACTOR_TOP;
        texture.repeat.set(1 / width, 1 / height);
        texture.offset.set(0.5, PENDULUM_RIG.protractorRadius / height);
        return texture;
    });
    const backFace = pivot[2] - clampSize[2] / 2;
    return (
        <mesh
            geometry={geometry}
            position={[pivot[0], pivot[1], backFace - PROTRACTOR_THICKNESS]}
            renderOrder={2}
        >
            <meshPhysicalMaterial
                attach="material-0"
                map={map}
                transparent
                depthWrite={false}
                roughness={0.15}
                side={THREE.DoubleSide}
            />
            <meshPhysicalMaterial
                attach="material-1"
                color="#dbe8ee"
                transparent
                opacity={0.5}
                roughness={0.2}
            />
        </mesh>
    );
}

/** One-metre rule lying flat on the bench in front of the stand. */
function MetreRuleModel({
    position = [0.42, 0.28],
    rotationY = -0.1,
}: {
    position?: [number, number];
    rotationY?: number;
}) {
    const map = useDisposable(() => createMetreRuleTexture());
    const thickness = 0.006;
    return (
        <mesh
            position={[position[0], LAB_BENCH.topY + thickness / 2, position[1]]}
            rotation={[0, rotationY, 0]}
            castShadow
            receiveShadow
        >
            <boxGeometry args={[1.0, thickness, 0.03]} />
            <meshStandardMaterial attach="material-0" color="#d9c48c" roughness={0.6} />
            <meshStandardMaterial attach="material-1" color="#d9c48c" roughness={0.6} />
            <meshStandardMaterial attach="material-2" map={map} roughness={0.55} />
            <meshStandardMaterial attach="material-3" color="#d9c48c" roughness={0.6} />
            <meshStandardMaterial attach="material-4" color="#d9c48c" roughness={0.6} />
            <meshStandardMaterial attach="material-5" color="#d9c48c" roughness={0.6} />
        </mesh>
    );
}

// Static apparatus: skip re-rendering when the scene re-renders for a new
// simulation snapshot (SCRUM-33).
export const RetortStand = memo(RetortStandModel);
export const Protractor = memo(ProtractorModel);
export const MetreRule = memo(MetreRuleModel);
