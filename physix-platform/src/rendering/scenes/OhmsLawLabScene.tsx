import { useFrame } from '@react-three/fiber';
import React, { useMemo, useState } from 'react';
import * as THREE from 'three';

import { useLocale } from '@/content/localize';
import {
    CONDUCTOR_SPECS,
    type ConductorId,
    type OhmsLawSimulation,
    type OhmsLawSnapshot,
    type PortId,
} from '@/experiments/ohms-law';
import GuardedCanvas from '@/rendering/controls/GuardedCanvas';
import LabCameraControls from '@/rendering/controls/LabCameraControls';
import { PortWireConnector } from '@/rendering/controls/PortWireConnector';
import SceneReadyMark from '@/rendering/controls/SceneReadyMark';
import {
    AnalogMeter,
    DcPowerSupply,
    KnifeSwitch,
    ResistorBoard,
} from '@/rendering/instruments/CircuitApparatus';
import LabelSprite from '@/rendering/instruments/LabelSprite';

import BenchContactShadows from './BenchContactShadows';
import LabEnvironment from './LabEnvironment';
import type { SceneQuality } from './labSceneConfig';
import {
    benchClearanceAt,
    type DeviceId,
    deviceToWorld,
    OHMS_CAMERA,
    OHMS_DEVICES,
    OHMS_PORT_FRAMES,
} from './ohmsLawLabConfig';
import { SceneDebugBridge } from './SceneDebug';
import { useSceneDebugModes } from './sceneDebugModes';

export interface OhmsLawLabSceneProps {
    simulation: OhmsLawSimulation;
    snapshot: OhmsLawSnapshot;
    labels?: boolean;
    portHint?: (active: PortId | null) => { port: PortId; text: string } | null;
    quality?: SceneQuality;
    wireframe?: boolean;
    /** Incremented by "Default view" to return the camera to its preset. */
    resetView?: number;
    onToggleSwitch?: () => void;
    onSelectConductor?: (conductor: ConductorId) => void;
}

/** Angular label height (≈26 px on the Ohm's Law canvas). */
const LABEL_HEIGHT = 0.026;
/** Angular lift that keeps each label a constant on-screen gap above its device. */
const LABEL_LIFT: [number, number] = [0, 0.03];

/** Label anchor on top of the highest solid of a device. */
function labelAnchor(device: DeviceId): [number, number, number] {
    const top = Math.max(...OHMS_DEVICES[device].solids.map((solid) => solid.top));
    return deviceToWorld(device, [0, top + 0.01, 0]);
}

function ApparatusLabels({ snapshot }: { snapshot: OhmsLawSnapshot }) {
    const { locale } = useLocale();
    const vi = locale === 'vi';
    const spec = CONDUCTOR_SPECS[snapshot.conductor];
    const resistor = labelAnchor('resistor');
    return (
        <group name="apparatus-labels">
            <LabelSprite
                text={vi ? 'Nguồn điện một chiều 0–12 V' : 'DC power supply 0–12 V'}
                position={labelAnchor('psu')}
                offset={LABEL_LIFT}
                height={LABEL_HEIGHT}
            />
            <LabelSprite
                text={
                    vi
                        ? `Khoá K · ${snapshot.switchClosed ? 'đóng' : 'mở'}`
                        : `Switch K · ${snapshot.switchClosed ? 'closed' : 'open'}`
                }
                position={labelAnchor('switch')}
                offset={LABEL_LIFT}
                height={LABEL_HEIGHT}
                tone={snapshot.switchClosed ? 'accent' : 'default'}
            />
            <LabelSprite
                text={`${vi ? 'Vật dẫn' : 'Conductor'} ${spec.id} · ${spec.resistanceOhm} Ω`}
                position={resistor}
                offset={[0, LABEL_LIFT[1] + 0.026]}
                height={LABEL_HEIGHT}
            />
            <LabelSprite
                text={vi ? 'Nhấp điện trở để đổi X / Y' : 'Click the resistor to swap X / Y'}
                position={resistor}
                offset={LABEL_LIFT}
                height={LABEL_HEIGHT * 0.8}
                tone="muted"
            />
            <LabelSprite
                text={vi ? 'Ampe kế (mA)' : 'Ammeter (mA)'}
                position={labelAnchor('ammeter')}
                offset={LABEL_LIFT}
                height={LABEL_HEIGHT}
            />
            <LabelSprite
                text={vi ? 'Vôn kế (V)' : 'Voltmeter (V)'}
                position={labelAnchor('voltmeter')}
                offset={LABEL_LIFT}
                height={LABEL_HEIGHT}
            />
        </group>
    );
}

function PortAnchor({
    port,
    label,
}: {
    port: PortId;
    label: React.RefObject<HTMLSpanElement | null>;
}) {
    const point = useMemo(() => new THREE.Vector3(), []);
    useFrame(({ camera, size }) => {
        const element = label.current;
        if (!element) return;
        point.fromArray(OHMS_PORT_FRAMES[port].position).project(camera);
        element.toggleAttribute(
            'hidden',
            Math.abs(point.z) > 1 || Math.abs(point.x) > 1 || Math.abs(point.y) > 1,
        );
        element.style.setProperty('left', ((point.x + 1) * size.width) / 2 + 'px');
        element.style.setProperty('top', ((1 - point.y) * size.height) / 2 + 'px');
    });
    return null;
}

export const OhmsLawLabScene: React.FC<OhmsLawLabSceneProps> = ({
    simulation,
    snapshot,
    labels = true,
    portHint,
    quality = 'standard',
    wireframe = false,
    resetView = 0,
    onToggleSwitch,
    onSelectConductor,
}) => {
    const [activePort, setActivePort] = useState<PortId | null>(null);
    const { locale } = useLocale();
    const urlModes = useSceneDebugModes();
    const debugModes = useMemo(
        () => (wireframe ? new Set([...urlModes, 'wireframe']) : urlModes),
        [urlModes, wireframe],
    );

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

    const label = React.useRef<HTMLSpanElement>(null);
    const hint = portHint?.(activePort);
    const conductor = CONDUCTOR_SPECS[snapshot.conductor];
    const selectConductor = onSelectConductor || ((id: ConductorId) => simulation.setConductor(id));

    return (
        <>
            <GuardedCanvas
                // The bench is static between actions: draw frames only on change.
                frameloop="demand"
                shadows="percentage"
                dpr={[1, quality === 'high' ? 1.75 : 1.25]}
                camera={{
                    position: OHMS_CAMERA.position,
                    fov: OHMS_CAMERA.fov,
                    near: OHMS_CAMERA.near,
                    far: OHMS_CAMERA.far,
                }}
                gl={{ toneMapping: THREE.NeutralToneMapping, toneMappingExposure: 1.0 }}
                style={{ width: '100%', height: '100%' }}
            >
                <LabEnvironment quality={quality} />

                {/* Circuit apparatus, each device resting on the bench top. */}
                <group name="ohms-law-apparatus">
                    <DcPowerSupply
                        voltage={snapshot.voltageSupplyV}
                        active={snapshot.switchClosed && snapshot.analysis.isValid}
                        onKnobClick={() => {
                            const nextV = (snapshot.voltageSupplyV + 2) % 14;
                            simulation.setVoltageSupply(nextV);
                        }}
                    />
                    <KnifeSwitch
                        closed={snapshot.switchClosed}
                        onToggle={onToggleSwitch || (() => simulation.toggleSwitch())}
                    />
                    <ResistorBoard
                        letter={conductor.id}
                        resistanceLabel={`R = ${conductor.resistanceOhm} Ω ±${conductor.tolerancePercent}%`}
                        materialLabel={
                            (locale === 'vi' ? conductor.nameVi : conductor.nameEn).match(
                                /\(([^)]+)\)/,
                            )?.[1] ?? ''
                        }
                        nichrome={snapshot.conductor === 'Y'}
                        onSelect={() => selectConductor(snapshot.conductor === 'X' ? 'Y' : 'X')}
                    />
                    <AnalogMeter
                        device="ammeter"
                        kind="ammeter"
                        value={snapshot.analysis.currentMA}
                    />
                    <AnalogMeter
                        device="voltmeter"
                        kind="voltmeter"
                        value={snapshot.analysis.voltageV}
                    />
                    {hint && <PortAnchor port={hint.port} label={label} />}
                    <PortWireConnector
                        wires={snapshot.wires}
                        ports={OHMS_PORT_FRAMES}
                        activePort={activePort}
                        onPortClick={handlePortClick}
                        onWireClick={handleWireClick}
                        clearanceAt={benchClearanceAt}
                    />
                </group>
                {/* Re-captured whenever what rests on the bench changes. The knife-switch
                blade is left out: it animates after the change, so a capture on the
                change frame would be wrong anyway, and re-capturing made every
                switch toggle re-render the whole shadow pass (SCRUM-33). */}
                <BenchContactShadows
                    reach={0.13}
                    captureKey={`${snapshot.wires.map((wire) => wire.id).join(',')}|${snapshot.conductor}`}
                />
                {labels && <ApparatusLabels snapshot={snapshot} />}
                {/* The Ohm's Law bench is wide: keep it framed on portrait canvases. */}
                <LabCameraControls
                    preset={OHMS_CAMERA}
                    resetToken={resetView}
                    designAspect={1.25}
                />
                <SceneDebugBridge modes={debugModes} />
                <SceneReadyMark name="ohms-law" />
            </GuardedCanvas>
            {hint && (
                <span ref={label} className="ohms-port-cue" role="status">
                    {hint.text}
                </span>
            )}
        </>
    );
};
