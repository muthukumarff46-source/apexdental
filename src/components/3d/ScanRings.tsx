import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Html } from '@react-three/drei';

interface ScanRingsProps {
  visible: boolean;
}

export const ScanRings: React.FC<ScanRingsProps> = ({ visible }) => {
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const laserPlaneRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    const time = state.clock.getElapsedTime();

    // Scale & visibility smooth animation
    const targetScale = visible ? 1 : 0;
    groupRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), delta * 5);

    if (!visible && groupRef.current.scale.x < 0.01) return;

    // Rotate scan rings in counter directions
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = time * 0.8;
      ring1Ref.current.rotation.x = Math.sin(time * 0.5) * 0.4;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z = -time * 1.2;
      ring2Ref.current.rotation.y = Math.cos(time * 0.6) * 0.4;
    }

    // Oscillate horizontal laser scanning plane up and down the tooth crown
    if (laserPlaneRef.current) {
      laserPlaneRef.current.position.y = Math.sin(time * 2.5) * 1.1 + 0.1;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Outer Cyan Scan Ring 1 */}
      <mesh ref={ring1Ref} rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[2.0, 0.02, 16, 100]} />
        <meshBasicMaterial color="#00f0ff" transparent opacity={0.7} />
      </mesh>

      {/* Inner Aqua Scan Ring 2 */}
      <mesh ref={ring2Ref} rotation={[-Math.PI / 4, Math.PI / 6, 0]}>
        <torusGeometry args={[1.6, 0.015, 16, 100]} />
        <meshBasicMaterial color="#38bdf8" transparent opacity={0.6} />
      </mesh>

      {/* Vertical Glowing Laser Scan Plane */}
      <mesh ref={laserPlaneRef} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[3.2, 3.2]} />
        <meshBasicMaterial
          color="#00f0ff"
          transparent
          opacity={0.22}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Floating Holographic Diagnostic Data Markers */}
      {visible && (
        <>
          <group position={[1.4, 0.8, 0]}>
            <Html distanceFactor={8} zIndexRange={[100, 0]}>
              <div className="bg-navy-900/90 border border-cyan-400/50 text-cyan-400 text-[10px] font-mono px-2 py-1 rounded backdrop-blur-md shadow-lg flex items-center gap-1.5 whitespace-nowrap animate-pulse">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping"></span>
                <span>SCAN: ENAMEL_DENSITY_99.4%</span>
              </div>
            </Html>
          </group>

          <group position={[-1.5, -0.4, 0]}>
            <Html distanceFactor={8} zIndexRange={[100, 0]}>
              <div className="bg-navy-900/90 border border-cyan-400/50 text-cyan-300 text-[10px] font-mono px-2 py-1 rounded backdrop-blur-md shadow-lg flex items-center gap-1.5 whitespace-nowrap">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                <span>ROOT_ALIGNMENT: 0.02mm OPTIMAL</span>
              </div>
            </Html>
          </group>

          <group position={[0, 1.6, 0]}>
            <Html distanceFactor={8} zIndexRange={[100, 0]}>
              <div className="bg-cyan-500/20 border border-cyan-300 text-cyan-200 text-[9px] font-mono px-2 py-0.5 rounded-full backdrop-blur-md uppercase tracking-wider">
                3D Diagnostic Mesh Active
              </div>
            </Html>
          </group>
        </>
      )}
    </group>
  );
};
