import { OrbitControls, Text } from '@react-three/drei';
import { Canvas } from '@react-three/fiber';
import React, { useState } from 'react';

import {
    type ConductorId,
    type OhmsLawSimulation,
    type OhmsLawSnapshot,
    type PortId,
} from '@/experiments/ohms-law';
import { PortWireConnector } from '@/rendering/controls/PortWireConnector';

import LabEnvironment from './LabEnvironment';
import type { SceneQuality } from './labSceneConfig';
import { OHMS_PORT_POSITIONS } from './ohmsLawLabConfig';

export interface OhmsLawLabSceneProps {
    simulation: OhmsLawSimulation;
    snapshot: OhmsLawSnapshot;
    labels?: boolean;
    quality?: SceneQuality;
    wireframe?: boolean;
    onToggleSwitch?: () => void;
    onSelectConductor?: (conductor: ConductorId) => void;
}

function DCPowerSupplyMesh({
    voltage,
    active,
    onKnobClick,
}: {
    voltage: number;
    active: boolean;
    onKnobClick?: () => void;
}) {
    return (
        <group position={[-1.2, 1.02, -0.4]}>
            {/* Main Metal Chassis */}
            <mesh position={[0, 0.15, 0]}>
                <boxGeometry args={[0.42, 0.3, 0.35]} />
                <meshStandardMaterial color="#2d3748" metalness={0.7} roughness={0.3} />
            </mesh>
            {/* Front Panel Inset */}
            <mesh position={[0, 0.15, 0.176]}>
                <boxGeometry args={[0.38, 0.26, 0.01]} />
                <meshStandardMaterial color="#1a202c" metalness={0.5} roughness={0.4} />
            </mesh>
            {/* Digital LED Display */}
            <mesh position={[0, 0.22, 0.183]}>
                <boxGeometry args={[0.22, 0.08, 0.005]} />
                <meshStandardMaterial color="#000000" />
            </mesh>
            <Text
                position={[0, 0.22, 0.187]}
                fontSize={0.045}
                color={active ? '#48bb78' : '#e53e3e'}
                anchorX="center"
                anchorY="middle"
            >
                {`${voltage.toFixed(2)} V`}
            </Text>
            {/* Title / Label */}
            <Text
                position={[0, 0.275, 0.185]}
                fontSize={0.022}
                color="#cbd5e0"
                anchorX="center"
                anchorY="middle"
            >
                DC POWER SUPPLY 0-12V
            </Text>
            {/* Voltage Control Knob */}
            <group position={[0, 0.11, 0.18]} onClick={onKnobClick}>
                <mesh rotation={[Math.PI / 2, 0, 0]}>
                    <cylinderGeometry args={[0.04, 0.04, 0.025, 24]} />
                    <meshStandardMaterial color="#4a5568" metalness={0.8} roughness={0.2} />
                </mesh>
                <mesh position={[0, 0.025, 0.015]} rotation={[0, 0, (voltage / 12) * Math.PI * 1.5]}>
                    <boxGeometry args={[0.006, 0.025, 0.005]} />
                    <meshStandardMaterial color="#ffffff" />
                </mesh>
            </group>
            {/* Terminal Labels */}
            <Text position={[-0.12, 0.03, 0.185]} fontSize={0.03} color="#e53e3e">
                (+)
            </Text>
            <Text position={[0.12, 0.03, 0.185]} fontSize={0.03} color="#a0aec0">
                (-)
            </Text>
        </group>
    );
}

function KnifeSwitchMesh({
    closed,
    onToggle,
}: {
    closed: boolean;
    onToggle?: () => void;
}) {
    // Rotation of switch arm: 0 rad when closed, ~0.65 rad (37 deg) upward when open
    const bladeAngle = closed ? 0 : 0.65;

    return (
        <group position={[-0.7, 1.02, 0.22]} onClick={onToggle}>
            {/* Insulated Base Board */}
            <mesh position={[0, 0.01, 0]}>
                <boxGeometry args={[0.38, 0.02, 0.16]} />
                <meshStandardMaterial color="#744210" roughness={0.7} />
            </mesh>
            {/* Left Contact Block (Hinge) */}
            <mesh position={[-0.15, 0.025, 0]}>
                <boxGeometry args={[0.04, 0.03, 0.05]} />
                <meshStandardMaterial color="#ecc94b" metalness={0.8} roughness={0.2} />
            </mesh>
            {/* Right Contact Clip (Jaw) */}
            <mesh position={[0.15, 0.025, 0]}>
                <boxGeometry args={[0.04, 0.03, 0.05]} />
                <meshStandardMaterial color="#ecc94b" metalness={0.8} roughness={0.2} />
            </mesh>
            {/* Pivoting Knife Blade Arm */}
            <group position={[-0.15, 0.03, 0]} rotation={[0, 0, bladeAngle]}>
                {/* Copper Blade */}
                <mesh position={[0.15, 0.01, 0]}>
                    <boxGeometry args={[0.3, 0.015, 0.008]} />
                    <meshStandardMaterial color="#d69e2e" metalness={0.9} roughness={0.1} />
                </mesh>
                {/* Insulated Handle */}
                <mesh position={[0.3, 0.01, 0]} rotation={[0, 0, Math.PI / 2]}>
                    <cylinderGeometry args={[0.015, 0.012, 0.06, 16]} />
                    <meshStandardMaterial color="#e53e3e" roughness={0.4} />
                </mesh>
            </group>
            {/* Status Text Indicator */}
            <Text
                position={[0, 0.025, 0.1]}
                fontSize={0.025}
                color={closed ? '#38a169' : '#e53e3e'}
                anchorX="center"
            >
                {closed ? 'CLOSED (ĐÓNG)' : 'OPEN (MỞ)'}
            </Text>
        </group>
    );
}

function ConductorBoardMesh({
    conductor,
    onSelect,
}: {
    conductor: ConductorId;
    onSelect?: (id: ConductorId) => void;
}) {
    const isX = conductor === 'X';

    return (
        <group position={[0.0, 1.02, 0.0]}>
            {/* Transparent Acrylic Platform */}
            <mesh position={[0, 0.01, 0]}>
                <boxGeometry args={[0.56, 0.02, 0.22]} />
                <meshPhysicalMaterial
                    color="#e2e8f0"
                    transmission={0.8}
                    opacity={0.9}
                    transparent
                    roughness={0.1}
                    ior={1.45}
                />
            </mesh>
            {/* Ceramic Resistor Body */}
            <mesh
                position={[0, 0.035, 0]}
                rotation={[0, 0, Math.PI / 2]}
                onClick={() => onSelect && onSelect(isX ? 'Y' : 'X')}
            >
                <cylinderGeometry args={[0.03, 0.03, 0.35, 24]} />
                <meshStandardMaterial
                    color={isX ? '#c53030' : '#2b6cb0'}
                    roughness={0.4}
                    metalness={0.1}
                />
            </mesh>
            {/* Metal Terminal Collars */}
            <mesh position={[-0.2, 0.035, 0]} rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.032, 0.032, 0.04, 24]} />
                <meshStandardMaterial color="#cbd5e0" metalness={0.9} roughness={0.1} />
            </mesh>
            <mesh position={[0.2, 0.035, 0]} rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.032, 0.032, 0.04, 24]} />
                <meshStandardMaterial color="#cbd5e0" metalness={0.9} roughness={0.1} />
            </mesh>
            {/* Identification Label */}
            <Text
                position={[0, 0.08, 0]}
                fontSize={0.035}
                color="#1a202c"
                anchorX="center"
                anchorY="bottom"
            >
                {isX ? 'VẬT DẪN X (Rx = 10 Ω)' : 'VẬT DẪN Y (Ry = 50 Ω)'}
            </Text>
            <Text
                position={[0, 0.022, 0.13]}
                fontSize={0.022}
                color="#4a5568"
                anchorX="center"
            >
                (Click vào điện trở để đổi vật dẫn X / Y)
            </Text>
        </group>
    );
}

function AnalogMeterMesh({
    position,
    title,
    unit,
    value,
    maxValue,
    colorTheme,
}: {
    position: [number, number, number];
    title: string;
    unit: string;
    value: number;
    maxValue: number;
    colorTheme: 'ammeter' | 'voltmeter';
}) {
    // Needle deflection angle: from -40 deg to +40 deg
    const clampedVal = Math.max(0, Math.min(maxValue, Math.abs(value)));
    const needleAngle = -0.7 + (clampedVal / maxValue) * 1.4;

    return (
        <group position={position} rotation={[-0.2, -0.15, 0]}>
            {/* Slanted Tabletop Meter Housing */}
            <mesh position={[0, 0.1, 0]}>
                <boxGeometry args={[0.28, 0.22, 0.2]} />
                <meshStandardMaterial color="#2d3748" roughness={0.4} metalness={0.3} />
            </mesh>
            {/* White Dial Face Glass */}
            <mesh position={[0, 0.14, 0.095]} rotation={[-0.45, 0, 0]}>
                <boxGeometry args={[0.24, 0.14, 0.005]} />
                <meshStandardMaterial color="#f7fafc" roughness={0.2} />
            </mesh>
            {/* Dial Labels */}
            <Text
                position={[0, 0.18, 0.1]}
                rotation={[-0.45, 0, 0]}
                fontSize={0.025}
                color="#2d3748"
                anchorX="center"
            >
                {title}
            </Text>
            {/* Digital Value Readout Bar */}
            <mesh position={[0, 0.1, 0.11]} rotation={[-0.45, 0, 0]}>
                <boxGeometry args={[0.18, 0.035, 0.005]} />
                <meshStandardMaterial color="#1a202c" />
            </mesh>
            <Text
                position={[0, 0.1, 0.115]}
                rotation={[-0.45, 0, 0]}
                fontSize={0.025}
                color={colorTheme === 'ammeter' ? '#63b3ed' : '#f6e05e'}
                anchorX="center"
                anchorY="middle"
            >
                {`${value.toFixed(2)} ${unit}`}
            </Text>
            {/* Meter Needle Pivot & Deflecting Pointer */}
            <group position={[0, 0.13, 0.105]} rotation={[-0.45, 0, 0]}>
                <mesh rotation={[0, 0, -needleAngle]}>
                    <cylinderGeometry args={[0.002, 0.002, 0.09, 8]} />
                    <meshStandardMaterial color="#e53e3e" roughness={0.2} />
                </mesh>
                <mesh>
                    <cylinderGeometry args={[0.012, 0.012, 0.01, 16]} />
                    <meshStandardMaterial color="#1a202c" metalness={0.8} />
                </mesh>
            </group>
            {/* Terminal Labels */}
            <Text position={[-0.08, 0.02, 0.11]} fontSize={0.022} color="#e53e3e">
                (+)
            </Text>
            <Text position={[0.08, 0.02, 0.11]} fontSize={0.022} color="#a0aec0">
                (-)
            </Text>
        </group>
    );
}

export const OhmsLawLabScene: React.FC<OhmsLawLabSceneProps> = ({
    simulation,
    snapshot,
    quality = 'standard',
    wireframe = false,
    onToggleSwitch,
    onSelectConductor,
}) => {
    const [activePort, setActivePort] = useState<PortId | null>(null);

    const handlePortClick = (port: PortId) => {
        if (!activePort) {
            setActivePort(port);
        } else if (activePort === port) {
            setActivePort(null);
        } else {
            // Determine wire color automatically: positive red, negative black, jumper blue
            const isPos = activePort.includes('pos') || port.includes('pos');
            const isNeg = activePort.includes('neg') || port.includes('neg');
            const color = isPos ? 'red' : isNeg ? 'black' : 'blue';

            simulation.addWire(activePort, port, color);
            setActivePort(null);
        }
    };

    const handleWireClick = (wireId: string) => {
        simulation.removeWire(wireId);
    };

    return (
        <Canvas
            shadows
            camera={{
                position: [0, 2.6, 2.3],
                fov: 46,
                near: 0.1,
                far: 30,
            }}
            style={{ width: '100%', height: '100%' }}
        >
            <OrbitControls
                target={[0, 1.05, 0]}
                minDistance={1.2}
                maxDistance={5.0}
                maxPolarAngle={Math.PI / 2.05}
            />

            <ambientLight intensity={0.65} />
            <directionalLight
                position={[3, 5, 2]}
                intensity={1.2}
                castShadow
                shadow-mapSize-width={2048}
                shadow-mapSize-height={2048}
            />
            <pointLight position={[-2, 3, -1]} intensity={0.5} />

            <LabEnvironment quality={quality} wireframe={wireframe} />

            {/* Circuit Apparatus Assembly on Workbench */}
            <group name="ohms-law-apparatus">
                {/* 1. DC Power Supply Unit */}
                <DCPowerSupplyMesh
                    voltage={snapshot.voltageSupplyV}
                    active={snapshot.switchClosed && snapshot.analysis.isValid}
                    onKnobClick={() => {
                        const nextV = (snapshot.voltageSupplyV + 2) % 14;
                        simulation.setVoltageSupply(nextV);
                    }}
                />

                {/* 2. Knife Switch */}
                <KnifeSwitchMesh
                    closed={snapshot.switchClosed}
                    onToggle={onToggleSwitch || (() => simulation.toggleSwitch())}
                />

                {/* 3. Conductor Board (X or Y) */}
                <ConductorBoardMesh
                    conductor={snapshot.conductor}
                    onSelect={onSelectConductor || ((id) => simulation.setConductor(id))}
                />

                {/* 4. Ammeter (Series Current Measurement) */}
                <AnalogMeterMesh
                    position={[0.75, 1.02, 0.25]}
                    title="AMMETER (AMPE KẾ)"
                    unit="mA"
                    value={snapshot.analysis.currentMA}
                    maxValue={600}
                    colorTheme="ammeter"
                />

                {/* 5. Voltmeter (Parallel Voltage Measurement) */}
                <AnalogMeterMesh
                    position={[0.75, 1.02, -0.35]}
                    title="VOLTMETER (VÔN KẾ)"
                    unit="V"
                    value={snapshot.analysis.voltageV}
                    maxValue={12}
                    colorTheme="voltmeter"
                />

                {/* 6. Interactive Connecting Wires & Sockets */}
                <PortWireConnector
                    wires={snapshot.wires}
                    portPositions={OHMS_PORT_POSITIONS}
                    activePort={activePort}
                    hoveredPort={null}
                    onPortClick={handlePortClick}
                    onWireClick={handleWireClick}
                />
            </group>
        </Canvas>
    );
};
