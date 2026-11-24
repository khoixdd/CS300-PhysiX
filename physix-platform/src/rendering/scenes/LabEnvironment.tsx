import { Environment, Lightformer } from '@react-three/drei';
import { memo } from 'react';

import LaboratoryRoom from './LaboratoryRoom';
import { LAB_BENCH, LAB_ROOM, type SceneQuality, SHADOW_FRUSTUM } from './labSceneConfig';

/**
 * Shared lighting for every lab. Light sources match the visible set: the
 * ceiling LED panels (key light, shadows) and the +X windows (cool fill).
 * The environment map is built from the same emitters, so metal apparatus
 * reflects a plausible room instead of a black void.
 *
 * Kept memoised so PMREM capture never re-runs on stopwatch renders.
 */
const LabEnvironment = memo(function LabEnvironment({ quality }: { quality: SceneQuality }) {
    const shadowSize = quality === 'high' ? 2048 : 1024;
    const { halfExtent, near, far } = SHADOW_FRUSTUM;
    const benchTarget: [number, number, number] = [
        LAB_BENCH.centerX,
        LAB_BENCH.topY,
        LAB_BENCH.centerZ,
    ];
    const { sillY, headY, centersZ } = LAB_ROOM.window;
    return (
        <>
            <color attach="background" args={['#dfe5e6']} />
            <hemisphereLight args={['#f6f8f7', '#a39a8c', 0.5]} />
            {/* Key light along the bearing of the nearest ceiling panel
                (x 1.6, z 0.9), so shadows fall the way the visible fixture implies. */}
            <directionalLight
                position={[benchTarget[0] + 2.56, benchTarget[1] + 3.84, benchTarget[2] + 1.44]}
                color="#fffaf0"
                intensity={2.7}
                castShadow
                shadow-mapSize={[shadowSize, shadowSize]}
                shadow-camera-left={-halfExtent}
                shadow-camera-right={halfExtent}
                shadow-camera-top={halfExtent}
                shadow-camera-bottom={-halfExtent}
                shadow-camera-near={near}
                shadow-camera-far={far}
                shadow-bias={-0.0002}
                shadow-normalBias={0.006}
                shadow-radius={3}
            >
                {/* Light targets are not scene children, so compute their world matrix once. */}
                <object3D
                    attach="target"
                    position={benchTarget}
                    onUpdate={(self) => self.updateMatrixWorld()}
                />
            </directionalLight>
            {/* Daylight through the window wall. */}
            <directionalLight
                position={[LAB_ROOM.maxX + 4, 2.8, -0.4]}
                color="#e8f1ff"
                intensity={0.75}
            >
                <object3D
                    attach="target"
                    position={benchTarget}
                    onUpdate={(self) => self.updateMatrixWorld()}
                />
            </directionalLight>
            <Environment
                resolution={quality === 'high' ? 256 : 128}
                frames={1}
                environmentIntensity={0.62}
            >
                {/* Room tone between the emitters: polished steel then reflects
                    painted walls instead of a black void. */}
                <color attach="background" args={['#5f6460']} />
                {[-1.6, 1.6].flatMap((x) =>
                    [-1.6, 0.9].map((z) => (
                        <Lightformer
                            key={`${x}${z}`}
                            form="rect"
                            intensity={2.4}
                            color="#fbfcff"
                            position={[x, LAB_ROOM.ceilingY - 0.05, z]}
                            rotation={[Math.PI / 2, 0, 0]}
                            scale={[1.2, 0.6, 1]}
                        />
                    )),
                )}
                {centersZ.map((z) => (
                    <Lightformer
                        key={z}
                        form="rect"
                        intensity={1.8}
                        color="#eef5ff"
                        position={[LAB_ROOM.maxX, (sillY + headY) / 2, z]}
                        rotation={[0, -Math.PI / 2, 0]}
                        scale={[1.4, headY - sillY, 1]}
                    />
                ))}
                {/* Pale walls bounce light back into chrome and glass. */}
                <Lightformer
                    form="rect"
                    intensity={0.45}
                    color="#f3f1ea"
                    position={[0, 1.6, LAB_ROOM.minZ]}
                    scale={[8, 3, 1]}
                />
                <Lightformer
                    form="rect"
                    intensity={0.35}
                    color="#eef0ec"
                    position={[0, 1.6, LAB_ROOM.maxZ]}
                    rotation={[0, Math.PI, 0]}
                    scale={[8, 3, 1]}
                />
                <Lightformer
                    form="rect"
                    intensity={0.3}
                    color="#d8d2c6"
                    position={[0, -1.5, 0]}
                    rotation={[-Math.PI / 2, 0, 0]}
                    scale={[8, 7, 1]}
                />
            </Environment>
            <LaboratoryRoom />
        </>
    );
});
export default LabEnvironment;
