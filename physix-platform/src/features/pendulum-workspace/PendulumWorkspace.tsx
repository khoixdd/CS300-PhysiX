import './pendulum-workspace.css';

import {
    bobPosition,
    centimetresToMetres,
    degToRad,
    kilogramsToGrams,
    type PendulumParameters,
    PendulumSimulation,
    radToDeg,
} from '@experiments/simple-pendulum';
import type { PendulumSnapshot } from '@experiments/simple-pendulum/PendulumExperiment';
import { OrbitControls } from '@react-three/drei';
import type { ThreeEvent } from '@react-three/fiber';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';

const INITIAL_PARAMETERS: PendulumParameters = { lengthM: 0.8, massKg: 0.1 };
const WORLD_SCALE = 1.45;
const HINGE: [number, number, number] = [0.55, 3.08, 0.28];
const PIVOT: [number, number, number] = [HINGE[0], HINGE[1], 0.35];
const BALL_RADIUS = 0.14;

function getInitialSnapshot(): PendulumSnapshot {
    const snapshot = new PendulumSimulation(INITIAL_PARAMETERS).getRenderSnapshot();
    const angleRad = degToRad(8);
    return { ...snapshot, angleRad, bob: bobPosition(angleRad, snapshot.parameters.lengthM) };
}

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
    onDrag: (point: THREE.Vector3) => void;
    onDragEnd: () => void;
}

function LabelSprite({ text, position, tone = 'default' }: { text: string; position?: [number, number, number]; tone?: 'default' | 'muted' | 'accent' }) {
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
        scaledContext.fillStyle = tone === 'accent' ? '#275bd4' : tone === 'muted' ? '#8492a4' : '#526176';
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
        <sprite position={position} scale={[height * (width / height) * 0.0039, 0.3, 1]} renderOrder={10}>
            <spriteMaterial attach="material" map={texture} transparent depthTest={false} />
        </sprite>
    );
}

function SimulationDriver({ simulation, paused, onTick }: { simulation: PendulumSimulation; paused: boolean; onTick: () => void }) {
    const uiUpdateAccumulator = useRef(0);
    useFrame((_, delta) => {
        if (paused || simulation.getSnapshot().status !== 'swinging') return;
        simulation.advance(delta);
        uiUpdateAccumulator.current += delta;
        if (uiUpdateAccumulator.current >= 1 / 12) {
            uiUpdateAccumulator.current = 0;
            onTick();
        }
    });
    return null;
}

function PendulumRig({ snapshot, simulation, onDragStart, onDrag, onDragEnd }: PendulumRigProps) {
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
    const bobPosition = pointFromSnapshot(snapshot);
    const length = snapshot.parameters.lengthM * WORLD_SCALE;
    const angle = snapshot.angleRad;
    const arcRadius = 0.42;
    const previousArcAngle = useRef<number | null>(null);
    const previousArcCamera = useRef(new THREE.Quaternion());

    useFrame(() => {
        const currentSnapshot = simulation.getSnapshot().status === 'swinging'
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
            ropeRef.current.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.normalize());
        }
        if (equilibriumRef.current) {
            equilibriumRef.current.position.set(PIVOT[0], PIVOT[1] - (currentLength + BALL_RADIUS) / 2, PIVOT[2]);
            equilibriumRef.current.scale.y = currentLength + BALL_RADIUS;
        }
        const angleChanged = previousArcAngle.current === null || Math.abs(previousArcAngle.current - currentSnapshot.angleRad) > 0.002;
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
                const offset = screenDown.clone().multiplyScalar(Math.cos(theta))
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
        const placeLabel = (ref: { current: THREE.Group | null }, x: number, y: number, z: number, rightOffset: number, upOffset: number) => {
            ref.current?.position.set(
                x + cameraRight.x * rightOffset + cameraUp.x * upOffset,
                y + cameraRight.y * rightOffset + cameraUp.y * upOffset,
                z + cameraRight.z * rightOffset + cameraUp.z * upOffset,
            );
        };
        placeLabel(standLabelRef, -0.35, 1.3, 0, -0.85, 0);
        placeLabel(ropeLabelRef, (PIVOT[0] + worldPosition[0]) / 2, (PIVOT[1] + worldPosition[1]) / 2, PIVOT[2], 0.9, 0.15);
        placeLabel(bobLabelRef, worldPosition[0], worldPosition[1], worldPosition[2], -0.82, 0);
        placeLabel(equilibriumLabelRef, PIVOT[0], PIVOT[1] - currentLength - BALL_RADIUS, PIVOT[2], 0.95, -0.2);
        placeLabel(angleLabelRef, PIVOT[0], PIVOT[1], PIVOT[2], 0.52, 0.35);
    });

    const dragPoint = (event: ThreeEvent<PointerEvent>) => {
        event.stopPropagation();
        onDrag(event.point);
    };

    return (
        <group>
            {/* Weighted, wide base and a rigid upright with a crossbar. */}
            <mesh position={[-0.35, -0.13, 0]} castShadow receiveShadow>
                <cylinderGeometry args={[0.74, 0.8, 0.18, 48]} />
                <meshStandardMaterial color="#64748b" metalness={0.68} roughness={0.3} />
            </mesh>
            <mesh position={[-0.35, -0.025, 0]} castShadow>
                <cylinderGeometry args={[0.68, 0.72, 0.045, 48]} />
                <meshStandardMaterial color="#d8e0e9" metalness={0.5} roughness={0.28} />
            </mesh>
            <mesh position={[-0.35, 1.53, 0]} castShadow>
                <boxGeometry args={[0.1, 3.12, 0.12]} />
                <meshStandardMaterial color="#aebdce" metalness={0.72} roughness={0.24} />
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
            <mesh ref={equilibriumRef} position={[PIVOT[0], PIVOT[1] - (length + BALL_RADIUS) / 2, PIVOT[2]]}>
                <cylinderGeometry args={[0.006, 0.006, 1, 8]} />
                <meshBasicMaterial color="#9ba9b9" transparent opacity={0.7} depthWrite={false} />
            </mesh>
            <mesh ref={ropeRef} castShadow>
                <cylinderGeometry args={[0.012, 0.012, 1, 10]} />
                <meshStandardMaterial color="#334155" metalness={0.2} roughness={0.58} />
            </mesh>
            <mesh ref={angleArcRef} geometry={new THREE.BufferGeometry()} visible={Math.abs(angle) > 0.001}>
                <meshBasicMaterial color="#2563eb" depthTest={false} />
            </mesh>

            {/* The visible ball is the direct manipulation handle. */}
            <mesh
                ref={bobRef}
                position={bobPosition}
                castShadow
                onPointerDown={(event) => {
                    event.stopPropagation();
                    (event.target as unknown as { setPointerCapture(pointerId: number): void }).setPointerCapture(event.pointerId);
                    onDragStart();
                    onDrag(event.point);
                }}
                onPointerMove={(event) => {
                    if (event.buttons > 0) dragPoint(event);
                }}
                onPointerUp={(event) => {
                    event.stopPropagation();
                    (event.target as unknown as { releasePointerCapture(pointerId: number): void }).releasePointerCapture(event.pointerId);
                    onDragEnd();
                }}
                onPointerOver={() => { document.body.style.cursor = 'grab'; }}
                onPointerOut={() => { document.body.style.cursor = ''; }}
            >
                <sphereGeometry args={[BALL_RADIUS, 40, 32]} />
                <meshStandardMaterial color="#334155" metalness={0.55} roughness={0.24} />
            </mesh>

            <group ref={standLabelRef}><LabelSprite text="Giá đỡ" /></group>
            <group ref={ropeLabelRef}><LabelSprite text={`Dây treo · ${snapshot.parameters.lengthM.toFixed(2)} m`} /></group>
            <group ref={bobLabelRef}>
                <LabelSprite text={`Vật nặng · ${Math.round(kilogramsToGrams(snapshot.parameters.massKg))} g`} />
            </group>
            <group ref={equilibriumLabelRef}><LabelSprite text="Vị trí cân bằng" tone="muted" /></group>
            <group ref={angleLabelRef}><LabelSprite text={`θ = ${Math.abs(radToDeg(angle)).toFixed(1)}°`} tone="accent" /></group>
        </group>
    );
}

interface PendulumCanvasProps extends PendulumRigProps {
    paused: boolean;
    onTick: () => void;
}

const PendulumCanvas = memo(function PendulumCanvas({ simulation, snapshot, paused, onTick, onDragStart, onDrag, onDragEnd }: PendulumCanvasProps) {
    return (
        <Canvas shadows dpr={[1, 2]} camera={{ position: [4.4, 3.15, 7.2], fov: 38, near: 0.1, far: 100 }}>
            <color attach="background" args={['#eef3f8']} />
            <ambientLight intensity={1.15} />
            <directionalLight position={[3, 7, 5]} intensity={2.1} castShadow shadow-mapSize={[1024, 1024]} />
            <directionalLight position={[-4, 3, -3]} intensity={0.7} color="#dbeafe" />
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.25, 0]} receiveShadow>
                <planeGeometry args={[200, 200]} />
                <shadowMaterial opacity={0.12} />
            </mesh>
            <mesh position={[0, -0.37, 0]} receiveShadow>
                <cylinderGeometry args={[5.5, 5.5, 0.16, 64]} />
                <meshStandardMaterial color="#f7f9fc" roughness={0.86} />
            </mesh>
            <SimulationDriver simulation={simulation} paused={paused} onTick={onTick} />
            <PendulumRig simulation={simulation} snapshot={snapshot} onDragStart={onDragStart} onDrag={onDrag} onDragEnd={onDragEnd} />
            <OrbitControls makeDefault target={[0.25, 1.55, 0]} minDistance={4.2} maxDistance={11} minPolarAngle={0.25} maxPolarAngle={Math.PI / 2.05} enableDamping />
        </Canvas>
    );
}, (previous, next) => (
    previous.simulation === next.simulation &&
    previous.paused === next.paused &&
    previous.onTick === next.onTick &&
    previous.onDragStart === next.onDragStart &&
    previous.onDrag === next.onDrag &&
    previous.onDragEnd === next.onDragEnd &&
    previous.snapshot.status === next.snapshot.status &&
    previous.snapshot.parameters.lengthM === next.snapshot.parameters.lengthM &&
    previous.snapshot.parameters.massKg === next.snapshot.parameters.massKg &&
    previous.snapshot.releaseAngleRad === next.snapshot.releaseAngleRad &&
    (next.snapshot.status !== 'setup' || previous.snapshot.angleRad === next.snapshot.angleRad)
));

export default function PendulumWorkspace() {
    const [sim] = useState(() => new PendulumSimulation(INITIAL_PARAMETERS));
    const [snapshot, setSnapshot] = useState(getInitialSnapshot);
    const [paused, setPaused] = useState(false);
    const [angleDeg, setAngleDeg] = useState(8);
    const angleRef = useRef(angleDeg);
    const sync = useCallback(() => {
        const next = sim.getRenderSnapshot();
        if (next.status === 'setup') {
            const angleRad = degToRad(angleRef.current);
            setSnapshot({ ...next, angleRad, bob: bobPosition(angleRad, next.parameters.lengthM) });
        } else {
            setSnapshot(next);
        }
    }, [sim]);

    const start = () => {
        if (snapshot.status === 'setup') {
            sim.arm();
            sim.setDragAngle(degToRad(angleRef.current));
            sim.release();
        } else if (snapshot.status === 'armed') {
            sim.release();
        }
        setPaused(false);
        sync();
    };

    const reset = () => {
        sim.resetTrial();
        setPaused(false);
        sync();
    };

    const changeParameters = (next: PendulumParameters) => {
        if (sim.getSnapshot().status === 'setup' && sim.setParameters(next).accepted) sync();
    };

    const beginDrag = useCallback(() => {
        if (sim.getSnapshot().status === 'setup') sim.arm();
    }, [sim]);

    const dragBob = useCallback((point: THREE.Vector3) => {
        const dx = point.x - PIVOT[0];
        const dy = point.y - PIVOT[1];
        const actual = sim.setDragAngle(Math.atan2(dx, -dy));
        angleRef.current = radToDeg(actual);
        setAngleDeg(angleRef.current);
        sync();
    }, [sim, sync]);

    const endDrag = useCallback(() => {
        if (sim.getSnapshot().status === 'armed') {
            if (!sim.release().accepted) sim.resetTrial();
        }
        sync();
    }, [sim, sync]);

    const setAngle = (degrees: number) => {
        angleRef.current = degrees;
        setAngleDeg(degrees);
        if (sim.getSnapshot().status === 'setup') sync();
    };

    const handleAngleChange = (degrees: number) => {
        setAngle(degrees);
    };

    return (
        <main className="pendulum-workspace">
            <header className="workspace-header">
                <div className="workspace-brand"><span className="brand-mark">P</span><span>PhysiX</span></div>
                <div className="workspace-title"><span className="eyebrow">PHYSICS LABORATORY</span><h1>Con lắc đơn</h1></div>
                <div className="workspace-status"><span className={`status-dot ${snapshot.status === 'swinging' && !paused ? 'is-running' : ''}`} />{paused ? 'Tạm dừng' : snapshot.status === 'swinging' ? 'Đang chạy' : 'Sẵn sàng'}</div>
            </header>

            <section className="lab-layout" aria-label="Không gian thí nghiệm con lắc đơn">
                <div className="scene-panel">
                    <div className="scene-caption"><span>WORKSPACE · 3D</span><span>Kéo quả nặng để đặt góc thả</span></div>
                    <PendulumCanvas simulation={sim} snapshot={snapshot} paused={paused} onTick={sync} onDragStart={beginDrag} onDrag={dragBob} onDragEnd={endDrag} />
                    <div className="scene-legend"><i />Mặt phẳng chuyển động <span>·</span> Lý tưởng, bỏ qua lực cản</div>
                </div>

                <aside className="controls-panel">
                    <div className="panel-heading"><div><span className="eyebrow">THIẾT LẬP</span><h2>Điều kiện thí nghiệm</h2></div><span className="panel-icon">⌁</span></div>
                    <label className="parameter-control">
                        <span><b>Chiều dài dây</b><output>{(snapshot.parameters.lengthM * 100).toFixed(0)} <small>cm</small></output></span>
                        <input type="range" min="20" max="150" step="1" value={snapshot.parameters.lengthM * 100} disabled={snapshot.status !== 'setup'} onChange={(event) => changeParameters({ ...snapshot.parameters, lengthM: centimetresToMetres(Number(event.target.value)) })} />
                        <span className="range-scale"><small>20 cm</small><small>150 cm</small></span>
                    </label>
                    <label className="parameter-control">
                        <span><b>Góc thả</b><output>{angleDeg.toFixed(0)} <small>°</small></output></span>
                        <input type="range" min="1" max="10" step="1" value={angleDeg} disabled={snapshot.status !== 'setup'} onChange={(event) => handleAngleChange(Number(event.target.value))} />
                        <span className="range-scale"><small>1°</small><small>10°</small></span>
                    </label>
                    <label className="parameter-control">
                        <span><b>Khối lượng vật</b><output>{Math.round(kilogramsToGrams(snapshot.parameters.massKg))} <small>g</small></output></span>
                        <input type="range" min="50" max="200" step="10" value={kilogramsToGrams(snapshot.parameters.massKg)} disabled={snapshot.status !== 'setup'} onChange={(event) => changeParameters({ ...snapshot.parameters, massKg: Number(event.target.value) / 1000 })} />
                        <span className="range-scale"><small>50 g</small><small>200 g</small></span>
                    </label>
                    <div className="physics-note"><span>i</span><p>Vật nặng kéo trong khung cảnh 3D để điều chỉnh góc ban đầu. Vận tốc được tính bằng mô hình con lắc đơn.</p></div>
                    <div className="live-readout"><span className="eyebrow">TRẠNG THÁI MÔ PHỎNG</span><div className="readout-row"><span>Góc tức thời</span><b>{Math.abs(radToDeg(snapshot.angleRad)).toFixed(1)}°</b></div><div className="readout-row"><span>Thời gian</span><b>{snapshot.timeS.toFixed(2)} s</b></div></div>
                    <div className="action-row">
                        {snapshot.status === 'swinging' ? <button className="button-primary" onClick={() => setPaused((value) => !value)}>{paused ? '▶  Tiếp tục' : 'Ⅱ  Tạm dừng'}</button> : <button className="button-primary" disabled={snapshot.status === 'armed'} onClick={start}>▶  Bắt đầu</button>}
                        <button className="button-secondary" onClick={reset}>↺ <span>Đặt lại</span></button>
                    </div>
                    <p className="interaction-hint">Xoay góc nhìn bằng chuột · Cuộn để phóng to</p>
                </aside>
            </section>
            <footer className="workspace-footer"><span>PHYSIX <b>·</b> PHÒNG THÍ NGHIỆM VẬT LÝ TƯƠNG TÁC</span><span>Mô hình số · g = 9,8 m/s²</span></footer>
        </main>
    );
}

