import { RoundedBox } from '@react-three/drei';
import { useEffect, useMemo } from 'react';
import * as THREE from 'three';

import { useLocale } from '@/content/localize';

import { LAB_ROOM } from './labSceneConfig';

/** Reproducible architectural set: +Y up; bench top supports the rig at -0.22.
 * Window openings are actual gaps between solid sill, lintel and mullions.
 * No stock photograph, remote model or externally hosted texture is needed.
 */
function woodTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 512;
    const context = canvas.getContext('2d')!;
    let seed: number = LAB_ROOM.seed;
    const random = () => {
        seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
        return seed / 4294967296;
    };
    context.fillStyle = '#b99f7b';
    context.fillRect(0, 0, 512, 512);
    for (let board = 0; board < 5; board++) {
        context.fillStyle = `rgba(${board % 2 ? '220,192,147' : '102,69,36'},0.045)`;
        context.fillRect(0, board * 103, 512, 102);
        context.fillStyle = 'rgba(78,52,29,0.17)';
        context.fillRect(0, board * 103, 512, 1);
    }
    for (let line = 0; line < 950; line++) {
        const y = random() * 512;
        context.strokeStyle = `rgba(83,55,32,${0.02 + random() * 0.07})`;
        context.lineWidth = random() * 1.2 + 0.2;
        context.beginPath();
        context.moveTo(0, y);
        for (let x = 0; x <= 512; x += 16)
            context.lineTo(x, y + Math.sin(x * 0.015 + line) * (0.3 + random() * 2));
        context.stroke();
    }
    const map = new THREE.CanvasTexture(canvas);
    map.colorSpace = THREE.SRGBColorSpace;
    map.wrapS = map.wrapT = THREE.RepeatWrapping;
    map.repeat.set(2, 1);
    map.anisotropy = 8;
    return map;
}

function Bottle({
    position,
    color,
    size = 1,
}: {
    position: [number, number, number];
    color: string;
    size?: number;
}) {
    const geometry = useMemo(
        () =>
            new THREE.LatheGeometry(
                [
                    new THREE.Vector2(0, 0),
                    new THREE.Vector2(0.15, 0),
                    new THREE.Vector2(0.19, 0.025),
                    new THREE.Vector2(0.2, 0.16),
                    new THREE.Vector2(0.18, 0.25),
                    new THREE.Vector2(0.075, 0.36),
                    new THREE.Vector2(0.065, 0.55),
                    new THREE.Vector2(0.08, 0.56),
                    new THREE.Vector2(0.08, 0.58),
                    new THREE.Vector2(0.05, 0.58),
                    new THREE.Vector2(0.05, 0.36),
                    new THREE.Vector2(0.16, 0.24),
                    new THREE.Vector2(0.18, 0.15),
                    new THREE.Vector2(0.17, 0.035),
                    new THREE.Vector2(0, 0.035),
                ],
                20,
            ),
        [],
    );
    useEffect(() => () => geometry.dispose(), [geometry]);
    return (
        <group position={position} scale={size}>
            <mesh geometry={geometry}>
                <meshPhysicalMaterial
                    color="#e1f1f2"
                    roughness={0.13}
                    metalness={0.1}
                    transparent
                    opacity={0.45}
                    depthWrite={false}
                    side={THREE.DoubleSide}
                />
            </mesh>
            <mesh position={[0, 0.11, 0]}>
                <cylinderGeometry args={[0.173, 0.16, 0.15, 20]} />
                <meshStandardMaterial color={color} roughness={0.3} transparent opacity={0.82} />
            </mesh>
        </group>
    );
}

function Cabinet({ x }: { x: number }) {
    return (
        <group position={[x, 0, LAB_ROOM.backZ + 0.38]} name="storage-cabinet">
            <RoundedBox
                args={[3.1, 1.5, 0.7]}
                radius={0.025}
                position={[0, -1.02, 0]}
                castShadow
                receiveShadow
            >
                <meshStandardMaterial color="#e5e4dc" roughness={0.72} />
            </RoundedBox>
            <RoundedBox
                args={[3.2, 0.13, 0.85]}
                radius={0.025}
                position={[0, -0.205, 0.05]}
                castShadow
            >
                <meshStandardMaterial color="#7b776d" roughness={0.55} />
            </RoundedBox>
            {[-1, 0, 1].map((offset) => (
                <group key={offset}>
                    <RoundedBox
                        args={[0.96, 1.37, 0.055]}
                        radius={0.012}
                        position={[offset, -1.01, 0.38]}
                    >
                        <meshStandardMaterial color="#edede7" roughness={0.65} />
                    </RoundedBox>
                    <RoundedBox
                        args={[0.04, 0.32, 0.04]}
                        radius={0.015}
                        position={[offset + 0.34, -0.85, 0.435]}
                    >
                        <meshStandardMaterial color="#9ca5a3" metalness={0.7} roughness={0.28} />
                    </RoundedBox>
                </group>
            ))}
            <group position={[0, 1.85, -0.03]}>
                <RoundedBox
                    args={[3.14, 3.3, 0.09]}
                    radius={0.025}
                    position={[0, 0, -0.32]}
                    receiveShadow
                >
                    <meshStandardMaterial color="#cdd3cb" roughness={0.8} />
                </RoundedBox>
                {[-1.55, 1.55].map((edge) => (
                    <RoundedBox
                        key={edge}
                        args={[0.09, 3.35, 0.64]}
                        radius={0.018}
                        position={[edge, 0, 0]}
                    >
                        <meshStandardMaterial color="#d7dbd5" roughness={0.6} />
                    </RoundedBox>
                ))}
                {[-1.65, -0.55, 0.55, 1.65].map((y) => (
                    <RoundedBox
                        key={y}
                        args={[3.15, 0.07, 0.66]}
                        radius={0.012}
                        position={[0, y, 0]}
                        castShadow
                    >
                        <meshStandardMaterial color="#e8eae3" roughness={0.65} />
                    </RoundedBox>
                ))}
                {[-1.1, 0, 1.1].flatMap((offset, i) =>
                    [-1.58, -0.48, 0.62].map((y, j) => (
                        <Bottle
                            key={`${i}-${j}`}
                            position={[offset + (j % 2) * 0.14, y, 0.02]}
                            color={['#a4bcbc', '#b7c299', '#b8a77d'][(i + j) % 3]}
                            size={0.75 + (i % 2) * 0.2}
                        />
                    )),
                )}
                {[-0.77, 0.77].map((offset) => (
                    <group key={offset} position={[offset, 0, 0.36]}>
                        <mesh>
                            <boxGeometry args={[1.46, 3.1, 0.025]} />
                            <meshPhysicalMaterial
                                color="#d6e5de"
                                roughness={0.2}
                                transparent
                                opacity={0.13}
                                depthWrite={false}
                            />
                        </mesh>
                        {[-0.74, 0.74].map((edge) => (
                            <RoundedBox
                                key={edge}
                                args={[0.045, 3.25, 0.065]}
                                radius={0.008}
                                position={[edge, 0, 0]}
                            >
                                <meshStandardMaterial
                                    color="#b8c1b9"
                                    roughness={0.4}
                                    metalness={0.3}
                                />
                            </RoundedBox>
                        ))}
                        {[-1.62, 1.62].map((edge) => (
                            <RoundedBox
                                key={edge}
                                args={[1.5, 0.045, 0.065]}
                                radius={0.008}
                                position={[0, edge, 0]}
                            >
                                <meshStandardMaterial
                                    color="#b8c1b9"
                                    roughness={0.4}
                                    metalness={0.3}
                                />
                            </RoundedBox>
                        ))}
                        <RoundedBox
                            args={[0.035, 0.22, 0.045]}
                            radius={0.01}
                            position={[offset < 0 ? 0.58 : -0.58, -0.16, 0.07]}
                        >
                            <meshStandardMaterial
                                color="#9ca7a0"
                                metalness={0.65}
                                roughness={0.25}
                            />
                        </RoundedBox>
                    </group>
                ))}
            </group>
        </group>
    );
}

function WallSign() {
    const { locale } = useLocale();
    const texture = useMemo(() => {
        const canvas = document.createElement('canvas');
        canvas.width = 768;
        canvas.height = 384;
        const context = canvas.getContext('2d')!;
        context.fillStyle = '#e8ece7';
        context.fillRect(0, 0, 768, 384);
        context.fillStyle = '#365663';
        context.font = '600 70px Segoe UI';
        context.fillText('PhysiX', 55, 100);
        context.font = '25px Segoe UI';
        context.fillStyle = '#7c8d8b';
        context.fillText(
            locale === 'vi' ? 'PHÒNG THỰC HÀNH VẬT LÍ' : 'PHYSICS LABORATORY',
            58,
            155,
        );
        context.font = '35px Georgia';
        context.fillStyle = '#647b7e';
        context.fillText('T = 2π√(l/g)', 58, 253);
        context.fillText('U = I · R', 420, 253);
        context.strokeStyle = '#b2c0b9';
        context.lineWidth = 2;
        context.beginPath();
        context.moveTo(58, 300);
        context.lineTo(710, 300);
        context.stroke();
        const map = new THREE.CanvasTexture(canvas);
        map.colorSpace = THREE.SRGBColorSpace;
        return map;
    }, [locale]);
    useEffect(() => () => texture.dispose(), [texture]);
    return (
        <group position={[3.2, 2.6, LAB_ROOM.backZ + 0.1]}>
            <RoundedBox args={[3.65, 1.9, 0.09]} radius={0.035}>
                <meshStandardMaterial color="#a8b4ac" roughness={0.7} />
            </RoundedBox>
            <mesh position={[0, 0, 0.055]}>
                <planeGeometry args={[3.5, 1.75]} />
                <meshBasicMaterial map={texture} />
            </mesh>
        </group>
    );
}

function Bench({ wood }: { wood: THREE.Texture }) {
    const tableTop = LAB_ROOM.benchTopY;
    return (
        <group name="experiment-bench">
            <RoundedBox
                args={[7.6, 0.18, 4.4]}
                radius={0.055}
                smoothness={3}
                position={[0, tableTop - 0.09, 0.4]}
                castShadow
                receiveShadow
            >
                <meshStandardMaterial
                    color="#e2cfb1"
                    map={wood}
                    bumpMap={wood}
                    bumpScale={0.012}
                    roughness={0.53}
                />
            </RoundedBox>
            <RoundedBox
                args={[7.15, 0.27, 3.95]}
                radius={0.02}
                position={[0, tableTop - 0.27, 0.4]}
                castShadow
            >
                <meshStandardMaterial color="#aa8b60" roughness={0.65} />
            </RoundedBox>
            {[-3.3, 3.3].flatMap((x) =>
                [-1.25, 2.05].map((z) => (
                    <RoundedBox
                        key={`${x}-${z}`}
                        args={[0.12, 1.23, 0.12]}
                        radius={0.018}
                        position={[x, -1.17, z]}
                        castShadow
                    >
                        <meshStandardMaterial color="#8b9692" metalness={0.65} roughness={0.35} />
                    </RoundedBox>
                )),
            )}
            {/* A ruler lies on the clear front-right section of the tabletop. */}
            <group position={[1.65, tableTop + 0.015, 1.35]} rotation={[0, -0.2, 0]}>
                <RoundedBox args={[2.5, 0.025, 0.22]} radius={0.008} castShadow>
                    <meshStandardMaterial color="#d4d8d4" metalness={0.55} roughness={0.35} />
                </RoundedBox>
                {Array.from({ length: 51 }, (_, i) => (
                    <mesh
                        key={i}
                        position={[-1.2 + i * 0.048, 0.014, -0.07 + (i % 5 === 0 ? 0.025 : 0)]}
                        rotation={[-Math.PI / 2, 0, 0]}
                    >
                        <planeGeometry args={[0.006, i % 5 === 0 ? 0.12 : 0.07]} />
                        <meshBasicMaterial color="#586969" />
                    </mesh>
                ))}
            </group>
        </group>
    );
}

export default function LaboratoryRoom({ wireframe = false }: { wireframe?: boolean }) {
    const wood = useMemo(() => woodTexture(), []);
    useEffect(() => () => wood.dispose(), [wood]);
    return (
        <group name="laboratory-room">
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, LAB_ROOM.floorY, 0]} receiveShadow>
                <planeGeometry args={[18, 24]} />
                <meshStandardMaterial color="#b8bcb8" roughness={0.87} wireframe={wireframe} />
            </mesh>
            {Array.from({ length: 15 }, (_, i) => (
                <mesh
                    key={i}
                    rotation={[-Math.PI / 2, 0, 0]}
                    position={[-8 + i * 1.2, LAB_ROOM.floorY + 0.002, -1]}
                >
                    <planeGeometry args={[0.007, 19]} />
                    <meshBasicMaterial color="#aeb3ae" />
                </mesh>
            ))}
            <mesh position={[0, 1.95, LAB_ROOM.backZ - 0.08]} receiveShadow>
                <boxGeometry args={[14.2, 7.5, 0.16]} />
                <meshStandardMaterial color="#eceee8" roughness={0.9} wireframe={wireframe} />
            </mesh>
            <mesh position={[-7.1, 1.95, -0.7]} receiveShadow>
                <boxGeometry args={[0.18, 7.5, 13]} />
                <meshStandardMaterial color="#e1e4db" roughness={0.9} wireframe={wireframe} />
            </mesh>
            <mesh position={[0, 5.72, -0.7]}>
                <boxGeometry args={[14.2, 0.18, 13]} />
                <meshStandardMaterial color="#edeee6" roughness={0.9} wireframe={wireframe} />
            </mesh>
            <mesh position={[LAB_ROOM.rightX, -1.05, -0.7]} receiveShadow>
                <boxGeometry args={[0.18, 1.5, 13]} />
                <meshStandardMaterial color="#e6e7de" roughness={0.9} />
            </mesh>
            <mesh position={[LAB_ROOM.rightX, 5.35, -0.7]}>
                <boxGeometry args={[0.18, 0.9, 13]} />
                <meshStandardMaterial color="#e6e7de" roughness={0.9} />
            </mesh>
            {[-6.6, -3.8, -1, 1.8, 4.6].map((z) => (
                <group key={z}>
                    <RoundedBox
                        args={[0.22, 5.25, 0.1]}
                        radius={0.015}
                        position={[6.94, 2.15, z]}
                        castShadow
                    >
                        <meshStandardMaterial color="#c5cec7" metalness={0.25} roughness={0.45} />
                    </RoundedBox>
                    <mesh position={[6.99, 2.15, z + 1.37]}>
                        <boxGeometry args={[0.025, 5.1, 2.65]} />
                        <meshPhysicalMaterial
                            color="#d7eaf0"
                            roughness={0.1}
                            transparent
                            opacity={0.08}
                            depthWrite={false}
                        />
                    </mesh>
                </group>
            ))}
            {[0.2, 3.35].map((y) => (
                <RoundedBox
                    key={y}
                    args={[0.24, 0.085, 12.2]}
                    radius={0.012}
                    position={[6.94, y, -0.6]}
                    castShadow
                >
                    <meshStandardMaterial color="#c3ccc5" roughness={0.45} />
                </RoundedBox>
            ))}
            <mesh position={[9, 2.1, -1]} rotation={[0, -Math.PI / 2, 0]}>
                <planeGeometry args={[22, 12]} />
                <meshBasicMaterial color="#dcebf0" />
            </mesh>
            {[-6, -2, 3].map((z, i) => (
                <group key={z} position={[8.3, 0, z]}>
                    <mesh position={[0, 0.8, 0]}>
                        <cylinderGeometry args={[0.035, 0.06, 3.8, 7]} />
                        <meshStandardMaterial color="#8b9174" roughness={1} />
                    </mesh>
                    {[0, 1, 2].map((j) => (
                        <mesh
                            key={j}
                            position={[0.1 + (j % 2) * 0.3, 1.8 + j * 0.5, (j % 2) * 0.6]}
                        >
                            <sphereGeometry args={[1.1 + i * 0.08, 8, 6]} />
                            <meshStandardMaterial
                                color={['#a4b499', '#b4c4a2', '#a7be9f'][j]}
                                roughness={1}
                            />
                        </mesh>
                    ))}
                </group>
            ))}
            <Cabinet x={-4.8} />
            <Cabinet x={-1.3} />
            <WallSign />
            <RoundedBox
                args={[4.8, 0.14, 1.35]}
                radius={0.035}
                position={[3.8, -0.2, -5.6]}
                receiveShadow
                castShadow
            >
                <meshStandardMaterial map={wood} roughness={0.6} />
            </RoundedBox>
            {[2, 5.5].map((x) => (
                <RoundedBox key={x} args={[0.1, 1.4, 0.1]} radius={0.012} position={[x, -1, -5.6]}>
                    <meshStandardMaterial color="#a7b0a7" metalness={0.4} roughness={0.5} />
                </RoundedBox>
            ))}
            <Bottle position={[2.4, -0.12, -5.6]} color="#9eb4c3" size={1.2} />
            <Bottle position={[3.1, -0.12, -5.7]} color="#b3c5aa" />
            <Bench wood={wood} />
        </group>
    );
}
