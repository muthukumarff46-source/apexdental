import React, { Suspense, useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { ContactShadows } from '@react-three/drei';
import { ToothModel } from './ToothModel';
import { ScanRings } from './ScanRings';
import { FloatingParticles } from './FloatingParticles';

interface SceneCanvasProps {
  scrollProgress: number;
  activeSection: number;
  hoveredService: string | null;
  onLoaded?: () => void;
}

export const SceneCanvas: React.FC<SceneCanvasProps> = ({
  scrollProgress,
  activeSection,
  hoveredService,
  onLoaded,
}) => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    // Notify parent when Canvas mounted
    if (onLoaded) {
      const timer = setTimeout(() => {
        onLoaded();
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [onLoaded]);

  return (
    <div className="fixed inset-0 w-full h-full pointer-events-none z-0">
      <Canvas
        camera={{ position: [0, 0, 7], fov: isMobile ? 55 : 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        shadows
        className="w-full h-full"
      >
        <color attach="background" args={['#030712']} />
        <fogExp2 attach="fog" args={['#030712', 0.035]} />

        {/* Studio Lighting Setup for Luxury Ceramic Tooth */}
        <ambientLight intensity={0.9} color="#e0f2fe" />
        
        {/* Key Light - Soft Warm White */}
        <directionalLight
          position={[5, 8, 5]}
          intensity={2.2}
          color="#ffffff"
          castShadow
          shadow-mapSize={[1024, 1024]}
          shadow-bias={-0.0001}
        />

        {/* Rim Light - Cyber Aqua Glow */}
        <directionalLight
          position={[-6, 4, -4]}
          intensity={2.5}
          color="#00f0ff"
        />

        {/* Fill Light - Deep Blue Shadow Fill */}
        <directionalLight
          position={[0, -5, 4]}
          intensity={0.8}
          color="#1e3a8a"
        />

        {/* Highlighting Spotlight on Tooth */}
        <spotLight
          position={[0, 10, 2]}
          angle={0.4}
          penumbra={1}
          intensity={3}
          color="#f8fafc"
        />

        <Suspense fallback={null}>
          <group position={[0, 0, 0]}>
            <ToothModel
              scrollProgress={scrollProgress}
              activeSection={activeSection}
              hoveredService={hoveredService}
              isMobile={isMobile}
            />

            <ScanRings visible={activeSection === 3} />

            <FloatingParticles
              count={isMobile ? 60 : 160}
              activeSection={activeSection}
            />

            {/* Soft Ambient Contact Shadow */}
            <ContactShadows
              position={[0, -2.2, 0]}
              opacity={0.6}
              scale={10}
              blur={2.5}
              far={4}
              color="#00f0ff"
            />
          </group>
        </Suspense>
      </Canvas>
    </div>
  );
};
