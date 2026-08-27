import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface FloatingParticlesProps {
  count?: number;
  activeSection: number;
}

export const FloatingParticles: React.FC<FloatingParticlesProps> = ({
  count = 150,
  activeSection,
}) => {
  const pointsRef = useRef<THREE.Points>(null);

  // Generate particle positions, scales, and speeds
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 15;
    }

    return pos;
  }, [count]);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;

    const time = state.clock.getElapsedTime();
    const positionAttr = pointsRef.current.geometry.attributes.position;

    // Gently float particles upward and wiggle
    for (let i = 0; i < count; i++) {
      let y = positionAttr.getY(i);
      y += delta * 0.3;
      if (y > 10) y = -10;

      let x = positionAttr.getX(i);
      x += Math.sin(time + i) * 0.002;

      positionAttr.setXY(i, x, y);
    }

    positionAttr.needsUpdate = true;

    // Rotate particle system slowly
    pointsRef.current.rotation.y = time * 0.03;
  });

  // Particle color responds to Section 5 (Smile Transformation)
  const particleColor = activeSection === 5 ? '#e0f2fe' : '#00f0ff';

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.12}
        color={particleColor}
        transparent
        opacity={0.65}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
};
