import { OrbitControls } from '@react-three/drei';
import { Canvas, type ThreeEvent, useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';

import { useLocale } from '@/content/localize';
import {
    kilogramsToGrams,
    type PendulumSimulation,
    type PendulumSnapshot,
    radToDeg,
} from '@/experiments/simple-pendulum';

import LabEnvironment from './LabEnvironment';
import { LAB_CAMERA, type SceneQuality } from './labSceneConfig';

const WORLD_SCALE = 1.45;
const HINGE: [number, number, number] = [0.55, 3.08, 0.28];
const PIVOT: [number, number, number] = [HINGE[0], HINGE[1], 0.35];
const BALL_RADIUS = 0.14;

function pointFromSnapshot(snapshot: PendulumSnapshot): [number, number, number] {
    return [
        PIVOT[0] + snapshot.bob.x * WORLD_SCALE,
        PIVOT[1] + snapshot.bob.y * WORLD_SCALE,
        PIVOT[2],
    ];
}

interface PendulumRigProps {
    snapshot: PendulumSnapshot;
    simulation: PendulumSimulation;
    onDragStart: () => void;
    onDrag: (angleRad: number) => void;
    labels: boolean;
    onDragEnd: () => void;
}

function LabelSprite({
    text,
    position,
    tone = 'default',
}: {
    text: string;
    position?: [number, number, number];
    tone?: 'default' | 'muted' | 'accent';
}) {
    const texture = useMemo(() => {
        const canvas = document.createElement('canvas');
        const context = canvas.getContext('2d');
        if (!context) return new THREE.CanvasTexture(canvas);

        const pixelRatio = 2;
        const height = 72;
        context.font = '600 24px Segoe UI, Tahoma, Arial, sans-serif';
        const width = Math.ceil(context.measureText(text).width + 32);
        canvas.width = width * pixelRatio;
        canvas.height = height * pixelRatio;
        const scaledContext = canvas.getContext('2d')!;
        scaledContext.scale(pixelRatio, pixelRatio);
        scaledContext.font = '600 24px Segoe UI, Tahoma, Arial, sans-serif';
        scaledContext.textBaseline = 'middle';
        scaledContext.shadowColor = 'rgba(28, 42, 62, 0.12)';
        scaledContext.shadowBlur = 8;
        scaledContext.shadowOffsetY = 2;
        scaledContext.fillStyle = 'rgba(255,255,255,0.97)';
        scaledContext.beginPath();
        scaledContext.roundRect(1, 1, width - 2, height - 2, 9);
        scaledContext.fill();
        scaledContext.shadowColor = 'transparent';
        scaledContext.lineWidth = 1;
        scaledContext.strokeStyle = tone === 'accent' ? '#cbdcff' : '#e5eaf0';
        scaledContext.stroke();
        scaledContext.fillStyle =
            tone === 'accent' ? '#275bd4' : tone === 'muted' ? '#8492a4' : '#526176';
        scaledContext.fillText(text, 16, height / 2 + 1);

        const map = new THREE.CanvasTexture(canvas);
        map.colorSpace = THREE.SRGBColorSpace;
        map.anisotropy = 4;
        return map;
    }, [text, tone]);

    useEffect(() => () => texture.dispose(), [texture]);
    const width = texture.image.width / 2;
    const height = texture.image.height / 2;

    return (
        <sprite
            position={position}
            scale={[height * (width / height) * 0.0039, 0.3, 1]}
            renderOrder={10}
        >
            <spriteMaterial attach="material" map={texture} transparent depthTest={false} />
        </sprite>
    );
}

function PendulumRig({
    snapshot,
    simulation,
    onDragStart,
    onDrag,
    onDragEnd,
    labels,
}: PendulumRigProps) {
    const { t } = useLocale();
    const bobRef = useRef<THREE.Mesh>(null);
    const ropeRef = useRef<THREE.Mesh>(null);
    const equilibriumRef = useRef<THREE.Mesh>(null);
    const angleArcRef = useRef<THREE.Mesh>(null);
    const standLabelRef = useRef<THREE.Group>(null);
    const ropeLabelRef = useRef<THREE.Group>(null);
    const bobLabelRef = useRef<THREE.Group>(null);
    const equilibriumLabelRef = useRef<THREE.Group>(null);
    const angleLabelRef = useRef<THREE.Group>(null);
    const { camera } = useThree();
    const pointer = useRef<number | null>(null);
    useEffect(
        () => () => {
            document.body.style.cursor = '';
        },
        [],
    );
    const bobPosition = pointFromSnapshot(snapshot);
    const length = snapshot.parameters.lengthM * WORLD_SCALE;
    const angle = snapshot.angleRad;
    const arcRadius = 0.42;
    const previousArcAngle = useRef<number | null>(null);
    const previousArcCamera = useRef(new THREE.Quaternion());

    useFrame(() => {
        const currentSnapshot =
            simulation.getSnapshot().status === 'swinging'
                ? simulation.getRenderSnapshot()
                : snapshot;
        const worldPosition = pointFromSnapshot(currentSnapshot);
        const currentLength = currentSnapshot.parameters.lengthM * WORLD_SCALE;
        const cameraRight = new THREE.Vector3(1, 0, 0).applyQuaternion(camera.quaternion);
        const cameraUp = new THREE.Vector3(0, 1, 0).applyQuaternion(camera.quaternion);
        const cameraDirection = camera.getWorldDirection(new THREE.Vector3());
        if (bobRef.current) bobRef.current.position.set(...worldPosition);
        if (ropeRef.current) {
            const start = new THREE.Vector3(...PIVOT);
            const end = new THREE.Vector3(...worldPosition);
            const direction = end.clone().sub(start);
            ropeRef.current.position.copy(start).add(end).multiplyScalar(0.5);
            ropeRef.current.scale.y = direction.length();
            ropeRef.current.quaternion.setFromUnitVectors(
                new THREE.Vector3(0, 1, 0),
                direction.normalize(),
            );
        }
        if (equilibriumRef.current) {
            equilibriumRef.current.position.set(
                PIVOT[0],
                PIVOT[1] - (currentLength + BALL_RADIUS) / 2,
                PIVOT[2],
            );
            equilibriumRef.current.scale.y = currentLength + BALL_RADIUS;
        }
        const angleChanged =
            previousArcAngle.current === null ||
            Math.abs(previousArcAngle.current - currentSnapshot.angleRad) > 0.002;
        const cameraChanged = previousArcCamera.current.angleTo(camera.quaternion) > 0.01;
        if (angleArcRef.current && (angleChanged || cameraChanged)) {
            const from = Math.min(0, currentSnapshot.angleRad);
            const to = Math.max(0, currentSnapshot.angleRad);
            const screenDown = new THREE.Vector3(0, -1, 0).projectOnPlane(cameraDirection);
            if (screenDown.lengthSq() < 0.02) screenDown.copy(cameraUp).negate();
            screenDown.normalize();
            const screenSwing = new THREE.Vector3(1, 0, 0).projectOnPlane(cameraDirection);
            if (screenSwing.lengthSq() < 0.02) screenSwing.copy(cameraRight);
            screenSwing.normalize();
            const points = Array.from({ length: 17 }, (_, index) => {
                const theta = from + ((to - from) * index) / 16;
                const offset = screenDown
                    .clone()
                    .multiplyScalar(Math.cos(theta))
                    .addScaledVector(screenSwing, Math.sin(theta))
                    .multiplyScalar(arcRadius);
                return new THREE.Vector3(
                    PIVOT[0] + offset.x,
                    PIVOT[1] + offset.y,
                    PIVOT[2] + offset.z,
                );
            });
            const curve = new THREE.CatmullRomCurve3(points);
            const geometry = new THREE.TubeGeometry(curve, 20, 0.009, 6, false);
            angleArcRef.current.geometry.dispose();
            angleArcRef.current.geometry = geometry;
            angleArcRef.current.visible = Math.abs(currentSnapshot.angleRad) > 0.001;
            previousArcAngle.current = currentSnapshot.angleRad;
            previousArcCamera.current.copy(camera.quaternion);
        }
        const placeLabel = (
            ref: { current: THREE.Group | null },
            x: number,
            y: number,
            z: number,
            rightOffset: number,
            upOffset: number,
        ) => {
            ref.current?.position.set(
                x + cameraRight.x * rightOffset + cameraUp.x * upOffset,
                y + cameraRight.y * rightOffset + cameraUp.y * upOffset,
                z + cameraRight.z * rightOffset + cameraUp.z * upOffset,
            );
        };
        placeLabel(standLabelRef, -0.35, 1.3, 0, -0.85, 0);
        placeLabel(
            ropeLabelRef,
            (PIVOT[0] + worldPosition[0]) / 2,
            (PIVOT[1] + worldPosition[1]) / 2,
            PIVOT[2],
            0.9,
            0.15,
        );
        placeLabel(bobLabelRef, worldPosition[0], worldPosition[1], worldPosition[2], -0.82, 0);
        placeLabel(
            equilibriumLabelRef,
            PIVOT[0],
            PIVOT[1] - currentLength - BALL_RADIUS,
            PIVOT[2],
            0.95,
            -0.2,
        );
        placeLabel(angleLabelRef, PIVOT[0], PIVOT[1], PIVOT[2], 0.52, 0.35);
    });

    const dragPoint = (event: ThreeEvent<PointerEvent>) => {
        event.stopPropagation();
        const point = new THREE.Vector3();
        const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), -PIVOT[2]);
        if (event.ray.intersectPlane(plane, point))
            onDrag(Math.atan2(point.x - PIVOT[0], -(point.y - PIVOT[1])));
    };

    return (
        <group>
            {/* Weighted, wide base and a rigid upright with a crossbar. */}
            <mesh position={[-0.35, -0.13, 0]} castShadow receiveShadow>
                <cylinderGeometry args={[0.74, 0.8, 0.18, 48]} />
                <meshStandardMaterial color="#414641" metalness={0.7} roughness={0.3} />
            </mesh>
            <mesh position={[-0.35, -0.025, 0]} castShadow>
                <cylinderGeometry args={[0.68, 0.72, 0.045, 48]} />
                <meshStandardMaterial color="#d8e0e9" metalness={0.5} roughness={0.28} />
            </mesh>
            <mesh position={[-0.35, 1.53, 0]} castShadow>
                <boxGeometry args={[0.1, 3.12, 0.12]} />
                <meshStandardMaterial color="#bfc5c2" metalness={0.8} roughness={0.23} />
            </mesh>
            <mesh position={[0.11, 3.08, 0]} castShadow>
                <boxGeometry args={[0.98, 0.12, 0.16]} />
                <meshStandardMaterial color="#c5d0dc" metalness={0.7} roughness={0.25} />
            </mesh>
            <mesh position={[HINGE[0], HINGE[1], HINGE[2] / 2]} castShadow>
                <boxGeometry args={[0.12, 0.12, HINGE[2]]} />
                <meshStandardMaterial color="#c5d0dc" metalness={0.7} roughness={0.25} />
            </mesh>
            <mesh position={HINGE} rotation={[Math.PI / 2, 0, 0]} castShadow>
                <cylinderGeometry args={[0.045, 0.045, 0.1, 24]} />
                <meshStandardMaterial color="#c5cfdb" metalness={0.76} roughness={0.24} />
            </mesh>

            {/* Equilibrium reference and live string. */}
            <mesh
                ref={equilibriumRef}
                position={[PIVOT[0], PIVOT[1] - (length + BALL_RADIUS) / 2, PIVOT[2]]}
            >
                <cylinderGeometry args={[0.006, 0.006, 1, 8]} />
                <meshBasicMaterial color="#9ba9b9" transparent opacity={0.7} depthWrite={false} />
            </mesh>
            <mesh ref={ropeRef} castShadow>
                <cylinderGeometry args={[0.012, 0.012, 1, 10]} />
                <meshStandardMaterial color="#334155" metalness={0.2} roughness={0.58} />
            </mesh>
            <mesh ref={angleArcRef} visible={Math.abs(angle) > 0.001}>
                <meshBasicMaterial color="#2563eb" depthTest={false} />
            </mesh>

            {/* The visible ball is the direct manipulation handle. */}
            <mesh
                ref={bobRef}
                position={bobPosition}
                castShadow
                onPointerDown={(event) => {
                    if (simulation.getSnapshot().status !== 'armed') return;
                    pointer.current = event.pointerId;
                    event.stopPropagation();
                    (
                        event.target as unknown as { setPointerCapture(pointerId: number): void }
                    ).setPointerCapture(event.pointerId);
                    onDragStart();
                    const point = new THREE.Vector3();
                    const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), -PIVOT[2]);
                    if (event.ray.intersectPlane(plane, point))
                        onDrag(Math.atan2(point.x - PIVOT[0], -(point.y - PIVOT[1])));
                }}
                onPointerMove={(event) => {
                    if (pointer.current === event.pointerId && event.buttons > 0) dragPoint(event);
                }}
                onPointerUp={(event) => {
                    if (pointer.current !== event.pointerId) return;
                    pointer.current = null;
                    event.stopPropagation();
                    (
                        event.target as unknown as {
                            releasePointerCapture(pointerId: number): void;
                        }
                    ).releasePointerCapture(event.pointerId);
                    onDragEnd();
                }}
                onPointerOver={() => {
                    if (simulation.getSnapshot().status === 'armed')
                        document.body.style.cursor = 'grab';
                }}
                onPointerOut={() => {
                    document.body.style.cursor = '';
                }}
            >
                <sphereGeometry args={[BALL_RADIUS, 40, 32]} />
                <meshStandardMaterial color="#a7a9a4" metalness={0.92} roughness={0.17} />
            </mesh>

            {labels && (
                <>
                    <group ref={standLabelRef}>
                        <LabelSprite text={t('Support stand')} />
                    </group>
                    <group ref={ropeLabelRef}>
                        <LabelSprite
                            text={`${t('String')} · ${snapshot.parameters.lengthM.toFixed(2)} m`}
                        />
                    </group>
                    <group ref={bobLabelRef}>
                        <LabelSprite
                            text={`${t('Bob')} · ${Math.round(kilogramsToGrams(snapshot.parameters.massKg))} g`}
                        />
                    </group>
                    <group ref={equilibriumLabelRef}>
                        <LabelSprite text={t('Equilibrium')} tone="muted" />
                    </group>
                    <group ref={angleLabelRef}>
                        <LabelSprite
                            text={`θ = ${Math.abs(radToDeg(angle)).toFixed(1)}°`}
                            tone="accent"
                        />
                    </group>
                </>
            )}
        </group>
    );
}

function CameraReset({ token }: { token: number }) {
    const { controls } = useThree();
    useEffect(() => {
        if (token && controls && 'reset' in controls)
            (controls as unknown as { reset: () => void }).reset();
    }, [token, controls]);
    return null;
}

export default function GuidedLabScene(
    props: PendulumRigProps & {
        resetView: number;
        cameraEnabled: boolean;
        quality: SceneQuality;
    },
) {
    const debug = new URLSearchParams(window.location.search).get('sceneDebug');
    const renderMode =
        typeof window !== 'undefined' ? window.localStorage.getItem('physix.render') : null;
    // Headless E2E can skip WebGL entirely; physics is driven by the workspace,
    // not by the renderer, so the experiment still advances normally.
    if (renderMode === 'none') {
        return (
            <div
                className="scene-placeholder"
                data-testid="scene-placeholder"
                style={{
                    minHeight: 360,
                    display: 'grid',
                    placeItems: 'center',
                    color: '#64748b',
                    background: 'linear-gradient(180deg,#eef2f7,#dde5ef)',
                    borderRadius: 12,
                }}
            >
                Prepared 3D apparatus (headless test mode)
            </div>
        );
    }
    const lightRender = renderMode === 'light';
    return (
        <Canvas
            shadows={!lightRender}
            dpr={lightRender ? 1 : [1, props.quality === 'high' ? 1.75 : 1.25]}
            camera={{
                position: LAB_CAMERA.position,
                fov: LAB_CAMERA.fov,
                near: LAB_CAMERA.near,
                far: LAB_CAMERA.far,
            }}
            gl={{
                antialias: !lightRender,
                toneMapping: lightRender ? THREE.NoToneMapping : THREE.ACESFilmicToneMapping,
                toneMappingExposure: 1.05,
            }}
        >
            <LabEnvironment quality={props.quality} wireframe={debug === 'wireframe'} />
            <PendulumRig {...props} />
            <OrbitControls
                makeDefault
                enabled={props.cameraEnabled}
                target={LAB_CAMERA.target}
                minDistance={6}
                maxDistance={11}
                minPolarAngle={0.7}
                maxPolarAngle={Math.PI / 2.2}
                minAzimuthAngle={-0.45}
                maxAzimuthAngle={0.6}
                enablePan={false}
                enableDamping
            />
            <CameraReset token={props.resetView} />
        </Canvas>
    );
}
