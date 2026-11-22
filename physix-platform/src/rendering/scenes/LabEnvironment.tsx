import { Environment, Lightformer } from '@react-three/drei';
import { memo } from 'react';

import LaboratoryRoom from './LaboratoryRoom';
import type { SceneQuality } from './labSceneConfig';

/** Keep PMREM/cube capture and the static set independent of stopwatch renders.
 * Drei recaptures an Environment portal when its children identity changes.
 */
const LabEnvironment = memo(function LabEnvironment({
    quality,
    wireframe,
}: {
    quality: SceneQuality;
    wireframe: boolean;
}) {
    const shadowSize = quality === 'high' ? 2048 : 1024;
    return (
        <>
            <color attach="background" args={['#e2e6dc']} />
            <hemisphereLight args={['#f4f6ed', '#8b8270', 1.25]} />
            <ambientLight intensity={0.3} />
            <directionalLight
                position={[6, 8, 1.5]}
                color="#fff3da"
                intensity={2.5}
                castShadow
                shadow-mapSize={[shadowSize, shadowSize]}
                shadow-camera-left={-8}
                shadow-camera-right={8}
                shadow-camera-top={8}
                shadow-camera-bottom={-8}
                shadow-normalBias={0.035}
                shadow-bias={-0.00015}
            />
            <directionalLight position={[-3, 4, 6]} intensity={0.6} color="#e3eef4" />
            <Environment resolution={quality === 'high' ? 256 : 128} frames={1}>
                <Lightformer
                    form="rect"
                    intensity={3}
                    color="#f6fbff"
                    position={[6, 3, 0]}
                    rotation={[0, -Math.PI / 2, 0]}
                    scale={[8, 4, 1]}
                />
                <Lightformer
                    form="rect"
                    intensity={1.2}
                    color="#fff4df"
                    position={[-3, 5, 3]}
                    rotation={[Math.PI / 2, 0, 0]}
                    scale={[5, 5, 1]}
                />
            </Environment>
            <LaboratoryRoom wireframe={wireframe} />
        </>
    );
});
export default LabEnvironment;
