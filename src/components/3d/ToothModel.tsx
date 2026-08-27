import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import * as THREE from 'three';
import toothImg from '../../assets/tooth.png';

interface ToothModelProps {
  scrollProgress: number;
  activeSection: number;
  hoveredService: string | null;
  isMobile?: boolean;
}

export const ToothModel: React.FC<ToothModelProps> = ({
  scrollProgress,
  activeSection,
  hoveredService,
  isMobile = false,
}) => {
  const toothGroupRef = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const glowMeshRef = useRef<THREE.Mesh>(null);

  // Load attached user tooth texture
  const texture = useTexture(toothImg || '/tooth.png');
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;

  // Custom Shader Material that removes white background seamlessly & adds dynamic scan/glow effects
  const toothMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        uTexture: { value: texture },
        uScanMode: { value: 0.0 },
        uGlow: { value: 0.0 },
        uBrightness: { value: 1.0 },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform sampler2D uTexture;
        uniform float uScanMode;
        uniform float uGlow;
        uniform float uBrightness;
        varying vec2 vUv;

        void main() {
          vec4 texColor = texture2D(uTexture, vUv);
          
          // Calculate brightness and color saturation to remove pure white background
          float brightness = (texColor.r + texColor.g + texColor.b) / 3.0;
          float maxDiff = max(abs(texColor.r - texColor.g), max(abs(texColor.g - texColor.b), abs(texColor.r - texColor.b)));
          
          // Key out white background with anti-aliased edge smoothstep
          float alpha = 1.0;
          if (brightness > 0.93 && maxDiff < 0.06) {
            alpha = smoothstep(0.99, 0.91, brightness);
          }

          vec3 color = texColor.rgb * uBrightness;

          // Technology Section: Cyber Scan effect
          if (uScanMode > 0.0) {
            float scanGrid = sin(vUv.y * 60.0) * 0.1 + 0.9;
            color = mix(color, vec3(0.0, 0.94, 1.0), uScanMode * 0.35);
            color *= scanGrid;
          }

          // Transformation Section: Enhanced diamond sparkle glow boost
          if (uGlow > 0.0) {
            color += vec3(0.1, 0.2, 0.3) * uGlow;
          }

          gl_FragColor = vec4(color, texColor.a * alpha);
        }
      `,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
  }, [texture]);

  // Backlight Soft Aura Glow Mesh Material
  const auraMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        uColor: { value: new THREE.Color('#00f0ff') },
        uIntensity: { value: 0.5 },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 uColor;
        uniform float uIntensity;
        varying vec2 vUv;

        void main() {
          float dist = distance(vUv, vec2(0.5));
          float alpha = smoothstep(0.5, 0.0, dist) * uIntensity;
          gl_FragColor = vec4(uColor, alpha);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
  }, []);

  // Animation Loop: Floating, Mouse Parallax, Scale & Section Storytelling
  useFrame((state, delta) => {
    if (!toothGroupRef.current) return;

    const time = state.clock.getElapsedTime();

    // Floating motion & subtle rotation/tilt
    const floatY = Math.sin(time * 1.5) * 0.1;
    const floatX = Math.cos(time * 1.2) * 0.03;
    const baseRotZ = Math.sin(time * 1.0) * 0.04;

    // Target positions & scales per section
    let targetX = 0;
    let targetY = floatY;
    let targetZ = 0;
    let targetRotY = (state.pointer.x * 0.25);
    let targetRotX = (-state.pointer.y * 0.25);
    let targetScale = 1.0;
    let scanMode = 0.0;
    let glowBoost = 0.0;
    let brightness = 1.0;

    if (activeSection === 1) {
      // HERO: Prominently positioned right/center
      targetX = isMobile ? 0 : 1.8;
      targetY = floatY + 0.1;
      targetScale = isMobile ? 1.0 : 1.45;
    } else if (activeSection === 2) {
      // SCROLL STORY: Zooms closer
      targetX = isMobile ? 0 : 0.9;
      targetY = floatY + 0.2;
      targetZ = 1.2;
      targetScale = isMobile ? 1.15 : 1.65;
    } else if (activeSection === 3) {
      // 3D TECH: Centered, scanning state
      targetX = 0;
      targetY = floatY;
      targetZ = 0.5;
      targetScale = 1.5;
      scanMode = 1.0;
    } else if (activeSection === 4) {
      // SERVICES: Moves back slightly to leave space for 3D treatment cards
      targetX = isMobile ? 0 : -0.2;
      targetY = floatY + 0.1;
      targetZ = -0.8;
      targetScale = 1.15;

      if (hoveredService) {
        targetScale = 1.3;
        glowBoost = 0.5;
      }
    } else if (activeSection === 5) {
      // SMILE TRANSFORMATION: Before -> After glow sweep
      targetX = 0;
      targetY = floatY;
      targetZ = 0.8;
      targetScale = 1.55;
      
      const morphFactor = Math.min(1, Math.max(0, (scrollProgress - 0.5) * 4));
      brightness = 1.0 + morphFactor * 0.35;
      glowBoost = morphFactor * 0.8;
    } else if (activeSection === 6) {
      // TRUST: Calmer, back right floating elegantly
      targetX = isMobile ? 0 : 2.0;
      targetY = floatY - 0.2;
      targetZ = -0.5;
      targetScale = 1.2;
    } else if (activeSection === 7) {
      // CLINIC / DOCTOR: Left profile
      targetX = isMobile ? 0 : -2.1;
      targetY = floatY;
      targetZ = 0;
      targetScale = 1.25;
    } else if (activeSection === 8) {
      // APPOINTMENT: Floating upward with radiant aura
      targetX = 0;
      targetY = floatY + 0.6;
      targetZ = 0.2;
      targetScale = 1.4;
      glowBoost = 1.0;
    }

    // Smooth Lerp Interpolation
    toothGroupRef.current.position.x = THREE.MathUtils.lerp(toothGroupRef.current.position.x, targetX + floatX, delta * 4);
    toothGroupRef.current.position.y = THREE.MathUtils.lerp(toothGroupRef.current.position.y, targetY, delta * 4);
    toothGroupRef.current.position.z = THREE.MathUtils.lerp(toothGroupRef.current.position.z, targetZ, delta * 4);

    toothGroupRef.current.rotation.x = THREE.MathUtils.lerp(toothGroupRef.current.rotation.x, targetRotX, delta * 3);
    toothGroupRef.current.rotation.y = THREE.MathUtils.lerp(toothGroupRef.current.rotation.y, targetRotY, delta * 3);
    toothGroupRef.current.rotation.z = THREE.MathUtils.lerp(toothGroupRef.current.rotation.z, baseRotZ, delta * 3);

    const currentScale = toothGroupRef.current.scale.x;
    const newScale = THREE.MathUtils.lerp(currentScale, targetScale, delta * 4);
    toothGroupRef.current.scale.set(newScale, newScale, newScale);

    // Update material uniforms
    toothMaterial.uniforms.uScanMode.value = THREE.MathUtils.lerp(toothMaterial.uniforms.uScanMode.value, scanMode, delta * 4);
    toothMaterial.uniforms.uGlow.value = THREE.MathUtils.lerp(toothMaterial.uniforms.uGlow.value, glowBoost, delta * 4);
    toothMaterial.uniforms.uBrightness.value = THREE.MathUtils.lerp(toothMaterial.uniforms.uBrightness.value, brightness, delta * 4);

    // Soft backlight aura pulse
    if (glowMeshRef.current) {
      auraMaterial.uniforms.uIntensity.value = 0.35 + Math.sin(time * 2.0) * 0.15 + glowBoost * 0.3;
    }
  });

  return (
    <group ref={toothGroupRef} position={[0, 0, 0]}>
      {/* Soft Cyan/Blue Backlight Aura Glow behind attached Tooth */}
      <mesh ref={glowMeshRef} position={[0, 0, -0.05]} scale={[3.6, 3.6, 1]}>
        <planeGeometry args={[1, 1]} />
        <primitive object={auraMaterial} attach="material" />
      </mesh>

      {/* Main Attached Tooth Image Visual Plane */}
      <mesh ref={meshRef} position={[0, 0, 0]}>
        <planeGeometry args={[2.5, 2.5]} />
        <primitive object={toothMaterial} attach="material" />
      </mesh>
    </group>
  );
};
