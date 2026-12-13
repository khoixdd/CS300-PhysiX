import { Html } from '@react-three/drei';
import { type ThreeEvent, useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';

import { useLocale } from '@/content/localize';
import {
    kilogramsToGrams,
    type PendulumSimulation,
    type PendulumSnapshot,
    radToDeg,
} from '@/experiments/simple-pendulum';
import GuardedCanvas from '@/rendering/controls/GuardedCanvas';
import LabCameraControls from '@/rendering/controls/LabCameraControls';
import SceneReadyMark from '@/rendering/controls/SceneReadyMark';
import { useCameraInteraction } from '@/rendering/controls/useCameraInteraction';
import LabelSprite from '@/rendering/instruments/LabelSprite';
import { MetreRule, Protractor, RetortStand } from '@/rendering/instruments/PendulumApparatus';

import BenchContactShadows from './BenchContactShadows';
import LabEnvironment from './LabEnvironment';
import {
    bobRadiusForMass,
    LAB_CAMERA,
    PENDULUM_CONTACT_REACH,
    PENDULUM_RIG,
    pendulumBobWorld,
    type SceneQuality,
} from './labSceneConfig';
import { SceneDebugBridge } from './SceneDebug';
import { useSceneDebugModes } from './sceneDebugModes';

const PIVOT = new THREE.Vector3(...PENDULUM_RIG.pivot);
/** Angular label height (≈30 px on a 840 px-tall canvas at 42° FOV). */
const LABEL_HEIGHT = 0.03;
const UP = new THREE.Vector3(0, 1, 0);

function pointFromSnapshot(snapshot: PendulumSnapshot) {
    return pendulumBobWorld(snapshot.bob.x, snapshot.bob.y);
}

interface PendulumRigProps {
    snapshot: PendulumSnapshot;
    simulation: PendulumSimulation;
    onDragStart: () => void;
    onDrag: (angleRad: number) => void;
    labels: boolean;
    onDragEnd: () => void;
    bobCue?: string;
}

function PendulumRig({
    snapshot,
    simulation,
    onDragStart,
    onDrag,
    onDragEnd,
    labels,
    bobCue,
}: PendulumRigProps) {
    const { t } = useLocale();
    const bobRef = useRef<THREE.Group>(null);
    const ropeRef = useRef<THREE.Mesh>(null);
    const equilibriumRef = useRef<THREE.Mesh>(null);
    const angleArcRef = useRef<THREE.Mesh>(null);
    const standLabelRef = useRef<THREE.Group>(null);
    const ropeLabelRef = useRef<THREE.Group>(null);
    const bobLabelRef = useRef<THREE.Group>(null);
    const equilibriumLabelRef = useRef<THREE.Group>(null);
    const angleLabelRef = useRef<THREE.Group>(null);
    const { camera } = useThree();
    const invalidate = useThree((state) => state.invalidate);
    const setCameraInteraction = useCameraInteraction();
    const pointer = useRef<number | null>(null);
    // Demand rendering: draw a frame whenever the authoritative snapshot or the labels change.
    useEffect(() => {
        invalidate();
    }, [snapshot, labels, invalidate]);
    useEffect(
        () => () => {
            document.body.style.cursor = '';
        },
        [],
    );
    const bobRadius = bobRadiusForMass(snapshot.parameters.massKg);
    const hookLength = 0.007;
    const angle = snapshot.angleRad;
    const previousArcAngle = useRef<number | null>(null);
    const previousArcCamera = useRef(new THREE.Quaternion());
    const scratch = useMemo(
        () => ({
            bob: new THREE.Vector3(),
            toPivot: new THREE.Vector3(),
            hookTop: new THREE.Vector3(),
            span: new THREE.Vector3(),
            right: new THREE.Vector3(),
            up: new THREE.Vector3(),
            direction: new THREE.Vector3(),
        }),
        [],
    );

    useFrame(() => {
        const currentSnapshot =
            simulation.getSnapshot().status === 'swinging'
                ? simulation.getRenderSnapshot()
                : snapshot;
        const lengthM = currentSnapshot.parameters.lengthM;
        const radius = bobRadiusForMass(currentSnapshot.parameters.massKg);
        const {
            bob,
            toPivot,
            hookTop,
            span,
            right: cameraRight,
            up: cameraUp,
            direction,
        } = scratch;
        bob.set(...pointFromSnapshot(currentSnapshot));
        cameraRight.set(1, 0, 0).applyQuaternion(camera.quaternion);
        cameraUp.set(0, 1, 0).applyQuaternion(camera.quaternion);
        camera.getWorldDirection(direction);
        toPivot.copy(PIVOT).sub(bob).normalize();
        if (bobRef.current) {
            bobRef.current.position.copy(bob);
            // The hook eye always points along the string toward the suspension point.
            bobRef.current.quaternion.setFromUnitVectors(UP, toPivot);
        }
        if (ropeRef.current) {
            hookTop.copy(bob).addScaledVector(toPivot, radius + hookLength);
            span.copy(hookTop).sub(PIVOT);
            ropeRef.current.position.copy(PIVOT).add(hookTop).multiplyScalar(0.5);
            ropeRef.current.scale.set(1, span.length(), 1);
            ropeRef.current.quaternion.setFromUnitVectors(UP, span.normalize());
        }
        if (equilibriumRef.current) {
            const reach = lengthM + radius;
            equilibriumRef.current.position.set(PIVOT.x, PIVOT.y - reach / 2, PIVOT.z);
            equilibriumRef.current.scale.y = reach;
        }
        const angleChanged =
            previousArcAngle.current === null ||
            Math.abs(previousArcAngle.current - currentSnapshot.angleRad) > 0.002;
        const cameraChanged = previousArcCamera.current.angleTo(camera.quaternion) > 0.01;
        if (angleArcRef.current && (angleChanged || cameraChanged)) {
            const from = Math.min(0, currentSnapshot.angleRad);
            const to = Math.max(0, currentSnapshot.angleRad);
            const screenDown = new THREE.Vector3(0, -1, 0).projectOnPlane(direction);
            if (screenDown.lengthSq() < 0.02) screenDown.copy(cameraUp).negate();
            screenDown.normalize();
            const screenSwing = new THREE.Vector3(1, 0, 0).projectOnPlane(direction);
            if (screenSwing.lengthSq() < 0.02) screenSwing.copy(cameraRight);
            screenSwing.normalize();
            const points = Array.from({ length: 17 }, (_, index) => {
                const theta = from + ((to - from) * index) / 16;
                return screenDown
                    .clone()
                    .multiplyScalar(Math.cos(theta))
                    .addScaledVector(screenSwing, Math.sin(theta))
                    .multiplyScalar(PENDULUM_RIG.angleArcRadius)
                    .add(PIVOT);
            });
            const geometry = new THREE.TubeGeometry(
                new THREE.CatmullRomCurve3(points),
                20,
                0.0028,
                6,
                false,
            );
            angleArcRef.current.geometry.dispose();
            angleArcRef.current.geometry = geometry;
            angleArcRef.current.visible = Math.abs(currentSnapshot.angleRad) > 0.001;
            previousArcAngle.current = currentSnapshot.angleRad;
            previousArcCamera.current.copy(camera.quaternion);
        }
        // Offsets are angular (screen) units scaled by the anchor's distance, so
        // labels keep the same on-screen gap from their part at any zoom.
        const placeLabel = (
            ref: { current: THREE.Group | null },
            x: number,
            y: number,
            z: number,
            rightOffset: number,
            upOffset: number,
        ) => {
            if (!ref.current) return;
            const distance = Math.hypot(
                camera.position.x - x,
                camera.position.y - y,
                camera.position.z - z,
            );
            const r = rightOffset * distance;
            const u = upOffset * distance;
            ref.current.position.set(
                x + cameraRight.x * r + cameraUp.x * u,
                y + cameraRight.y * r + cameraUp.y * u,
                z + cameraRight.z * r + cameraUp.z * u,
            );
        };
        placeLabel(
            standLabelRef,
            PENDULUM_RIG.rodX,
            // Low on the rod, near the base: clear of the bob label for guided lengths.
            PENDULUM_RIG.base.topY + 0.22,
            PENDULUM_RIG.rodZ,
            -0.09,
            0,
        );
        placeLabel(
            ropeLabelRef,
            (PIVOT.x + bob.x) / 2,
            (PIVOT.y + bob.y) / 2,
            PIVOT.z,
            0.097,
            0.017,
        );
        placeLabel(bobLabelRef, bob.x, bob.y, bob.z, -0.087, 0);
        placeLabel(equilibriumLabelRef, PIVOT.x, PIVOT.y - lengthM - radius, PIVOT.z, 0.1, -0.022);
        placeLabel(
            angleLabelRef,
            PIVOT.x,
            PIVOT.y,
            PIVOT.z,
            Math.max(
                0.127,
                PENDULUM_RIG.protractorRadius / camera.position.distanceTo(PIVOT) + 0.056,
            ),
            -0.017,
        );
    });

    /**
     * Release angle under the pointer. The bob swings in the vertical plane
     * z = pivot.z; when the camera looks at that plane nearly edge-on (side
     * views, now that the camera orbits freely) the ray hits it far away or not
     * at all, so the pointer is read on a vertical plane facing the camera and
     * its sideways offset is mapped onto the swing direction instead.
     */
    const angleFromRay = (event: ThreeEvent<PointerEvent>) => {
        const point = new THREE.Vector3();
        const facing = Math.abs(event.ray.direction.z);
        if (facing >= 0.3) {
            const swingPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), -PIVOT.z);
            if (event.ray.intersectPlane(swingPlane, point))
                onDrag(Math.atan2(point.x - PIVOT.x, -(point.y - PIVOT.y)));
            return;
        }
        const normal = new THREE.Vector3(event.ray.direction.x, 0, event.ray.direction.z);
        if (normal.lengthSq() < 1e-6) return;
        normal.normalize();
        const viewPlane = new THREE.Plane().setFromNormalAndCoplanarPoint(normal, PIVOT);
        if (!event.ray.intersectPlane(viewPlane, point)) return;
        const sideways = new THREE.Vector3().crossVectors(UP, normal).normalize();
        const offset = point.clone().sub(PIVOT).dot(sideways) * Math.sign(sideways.x || 1);
        onDrag(Math.atan2(offset, -(point.y - PIVOT.y)));
    };
    const endDrag = () => {
        pointer.current = null;
        setCameraInteraction(true);
        document.body.style.cursor = '';
    };

    const restPosition = pointFromSnapshot(snapshot);

    return (
        <group name="pendulum-apparatus">
            <RetortStand />
            <Protractor />
            <MetreRule />

            {/* Plumb reference through the suspension point, and the live string. */}
            <mesh
                ref={equilibriumRef}
                position={[PIVOT.x, PIVOT.y - snapshot.parameters.lengthM / 2, PIVOT.z]}
            >
                <cylinderGeometry args={[0.0012, 0.0012, 1, 8]} />
                <meshBasicMaterial color="#8a9bb0" transparent opacity={0.55} depthWrite={false} />
            </mesh>
            <mesh ref={ropeRef} castShadow>
                <cylinderGeometry
                    args={[PENDULUM_RIG.stringRadius, PENDULUM_RIG.stringRadius, 1, 8]}
                />
                <meshStandardMaterial color="#47392f" roughness={0.75} />
            </mesh>
            <mesh ref={angleArcRef} visible={Math.abs(angle) > 0.001} renderOrder={5}>
                <meshBasicMaterial color="#ba481c" depthTest={false} toneMapped={false} />
            </mesh>

            {/* Solid steel bob with a screw eye; the group's +Y follows the string. */}
            <group ref={bobRef} position={restPosition}>
                {bobCue && (
                    <Html
                        zIndexRange={[4, 0]}
                        pointerEvents="none"
                        style={{ pointerEvents: 'none' }}
                    >
                        <span className="pendulum-bob-cue" aria-hidden="true">
                            {bobCue}
                        </span>
                    </Html>
                )}
                <mesh castShadow scale={bobRadius}>
                    <sphereGeometry args={[1, 48, 32]} />
                    <meshStandardMaterial
                        color="#dce1e4"
                        metalness={0.92}
                        roughness={0.2}
                        envMapIntensity={1.35}
                    />
                </mesh>
                <mesh position={[0, bobRadius + hookLength / 2, 0]}>
                    <torusGeometry args={[hookLength / 2, 0.0009, 8, 20]} />
                    <meshStandardMaterial color="#c4c9cd" metalness={0.9} roughness={0.25} />
                </mesh>
                {/* The visible ball is the direct-manipulation handle; this larger,
                    never-drawn sphere keeps a real-size bob easy to grab. */}
                <mesh
                    onPointerDown={(event) => {
                        if (simulation.getSnapshot().status !== 'armed') return;
                        pointer.current = event.pointerId;
                        event.stopPropagation();
                        // Hold the camera still only while the bob is held.
                        setCameraInteraction(false);
                        document.body.style.cursor = 'grabbing';
                        (
                            event.target as unknown as {
                                setPointerCapture(pointerId: number): void;
                            }
                        ).setPointerCapture(event.pointerId);
                        onDragStart();
                        angleFromRay(event);
                    }}
                    onPointerMove={(event) => {
                        if (pointer.current === event.pointerId && event.buttons > 0) {
                            event.stopPropagation();
                            angleFromRay(event);
                        }
                    }}
                    onPointerUp={(event) => {
                        if (pointer.current !== event.pointerId) return;
                        endDrag();
                        event.stopPropagation();
                        (
                            event.target as unknown as {
                                releasePointerCapture(pointerId: number): void;
                            }
                        ).releasePointerCapture(event.pointerId);
                        onDragEnd();
                    }}
                    onLostPointerCapture={() => {
                        if (pointer.current !== null) endDrag();
                    }}
                    onPointerOver={() => {
                        if (simulation.getSnapshot().status === 'armed')
                            document.body.style.cursor = 'grab';
                    }}
                    onPointerOut={() => {
                        document.body.style.cursor = '';
                    }}
                >
                    <sphereGeometry args={[PENDULUM_RIG.bobPickRadius, 16, 12]} />
                    <meshBasicMaterial
                        transparent
                        opacity={0}
                        depthWrite={false}
                        colorWrite={false}
                    />
                </mesh>
            </group>

            {labels && (
                <>
                    <group ref={standLabelRef}>
                        <LabelSprite text={t('Support stand')} height={LABEL_HEIGHT} />
                    </group>
                    <group ref={ropeLabelRef}>
                        <LabelSprite
                            text={`${t('String')} · ${snapshot.parameters.lengthM.toFixed(2)} m`}
                            height={LABEL_HEIGHT}
                        />
                    </group>
                    <group ref={bobLabelRef}>
                        <LabelSprite
                            text={`${t('Bob')} · ${Math.round(kilogramsToGrams(snapshot.parameters.massKg))} g`}
                            height={LABEL_HEIGHT}
                        />
                    </group>
                    <group ref={equilibriumLabelRef}>
                        <LabelSprite text={t('Equilibrium')} tone="muted" height={LABEL_HEIGHT} />
                    </group>
                    <group ref={angleLabelRef}>
                        <LabelSprite
                            text={`θ = ${Math.abs(radToDeg(angle)).toFixed(1)}°`}
                            tone="accent"
                            height={LABEL_HEIGHT * 1.6}
                        />
                    </group>
                </>
            )}
        </group>
    );
}

export type PendulumView = 'default' | 'room' | 'bench' | 'scale';

function PendulumCamera({ view, length }: { view: { name: PendulumView } | null; length: number }) {
    const controls = useThree((state) => state.controls) as React.ComponentRef<
        typeof import('@react-three/drei').OrbitControls
    > | null;
    const camera = useThree((state) => state.camera);
    const invalidate = useThree((state) => state.invalidate);
    const flight = useRef<{
        from: THREE.Spherical;
        start: THREE.Vector3;
        to: THREE.Spherical;
        orbit: THREE.Spherical;
        target: THREE.Vector3;
        elapsed: number;
    } | null>(null);
    const span = view?.name === 'bench' ? length : 0;
    useEffect(() => {
        if (!controls || !view) return;
        const target = new THREE.Vector3(...LAB_CAMERA.target);
        const to = new THREE.Vector3(...LAB_CAMERA.position);
        if (view.name === 'room') {
            target.set(-0.14, 1.54, 0.1);
            to.set(-1.48, 2.25, 2.71);
        } else if (view.name === 'bench') {
            target.copy(PIVOT);
            target.y -= span * 0.48;
            to.copy(target).add(
                new THREE.Vector3(-0.26, 0.16, 1).multiplyScalar(
                    Math.max(0.62, (span + 0.22) / 0.76),
                ),
            );
        } else if (view.name === 'scale') {
            target.copy(PIVOT);
            target.y -= 0.065;
            to.copy(target).add(new THREE.Vector3(0, 0, 0.61));
        }
        // Follow the shorter orbit even when the user starts behind the bench.
        const from = new THREE.Spherical().setFromVector3(
            camera.position.clone().sub(controls.target),
        );
        const end = new THREE.Spherical().setFromVector3(to.sub(target));
        end.theta -= 2 * Math.PI * Math.round((end.theta - from.theta) / (2 * Math.PI));
        flight.current = {
            from,
            orbit: from.clone(),
            start: controls.target.clone(),
            to: end,
            target,
            elapsed: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 0,
        };
        const cancel = () => {
            flight.current = null;
        };
        controls.addEventListener('start', cancel);
        invalidate();
        return () => {
            controls.removeEventListener('start', cancel);
            cancel();
        };
    }, [camera, controls, invalidate, view, span]);
    useFrame((_, delta) => {
        const move = flight.current;
        if (!move || !controls) return;
        if (!controls.enabled) {
            flight.current = null;
            return;
        }
        move.elapsed += Math.min(delta, 0.05);
        const t = THREE.MathUtils.smoothstep(move.elapsed, 0, 0.58);
        move.orbit.set(
            THREE.MathUtils.lerp(move.from.radius, move.to.radius, t),
            THREE.MathUtils.lerp(move.from.phi, move.to.phi, t),
            THREE.MathUtils.lerp(move.from.theta, move.to.theta, t),
        );
        controls.target.lerpVectors(move.start, move.target, t);
        camera.position.setFromSpherical(move.orbit).add(controls.target);
        controls.update();
        if (t === 1) flight.current = null;
        else invalidate();
    });
    return null;
}

export default function GuidedLabScene(
    props: PendulumRigProps & {
        view: { name: PendulumView } | null;
        quality: SceneQuality;
    },
) {
    const debugModes = useSceneDebugModes();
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
        <GuardedCanvas
            // Render on demand: continuously only while the bob swings; otherwise a
            // frame is drawn when state, labels or the camera change.
            frameloop={props.snapshot.status === 'swinging' ? 'always' : 'demand'}
            shadows={lightRender ? false : 'percentage'}
            dpr={lightRender ? 1 : [1, props.quality === 'high' ? 1.75 : 1.25]}
            camera={{
                position: LAB_CAMERA.position,
                fov: LAB_CAMERA.fov,
                near: LAB_CAMERA.near,
                far: LAB_CAMERA.far,
            }}
            gl={{
                antialias: !lightRender,
                toneMapping: lightRender ? THREE.NoToneMapping : THREE.NeutralToneMapping,
                toneMappingExposure: 1.05,
            }}
        >
            <LabEnvironment quality={props.quality} daylight />
            <PendulumRig {...props} />
            {!lightRender && <BenchContactShadows reach={PENDULUM_CONTACT_REACH} />}
            <LabCameraControls preset={LAB_CAMERA} resetToken={0} />
            <PendulumCamera view={props.view} length={props.snapshot.parameters.lengthM} />
            <SceneDebugBridge modes={debugModes} />
            <SceneReadyMark name="pendulum" />
        </GuardedCanvas>
    );
}
