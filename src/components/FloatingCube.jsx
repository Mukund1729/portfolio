import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshTransmissionMaterial, Environment, Sparkles, PerspectiveCamera } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';

function CyberCore() {
  const meshRef = useRef();
  
  // Slow, steady rotation
  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x -= delta * 0.08;
      meshRef.current.rotation.y -= delta * 0.12;
    }
  });

  return (
    <group ref={meshRef}>
      {/* 1. Inner Nucleus (Warm cinematic orange core) */}
      <mesh scale={0.45}>
        <dodecahedronGeometry args={[1, 0]} /> 
        <meshStandardMaterial 
          color="#e25822" 
          emissive="#ff4500"
          emissiveIntensity={1.2} 
          toneMapped={false}
        />
      </mesh>

      {/* 2. Glass Shell (Refractive Dark Charcoal Glass) */}
      <mesh scale={1.05}> 
        <icosahedronGeometry args={[1, 0]} /> 
        <MeshTransmissionMaterial
          backside
          backsideThickness={0.8}
          thickness={0.4}
          roughness={0.15}
          transmission={0.95}
          ior={1.4}
          chromaticAberration={0.15}
          anisotropy={0.5}
          distortion={0.15}
          distortionScale={0.2}
          temporalDistortion={0.05}
          color="#1c1917" // Stone charcoal dark tint
          bg="#08080a"
        />
      </mesh>
      
      {/* 3. Wireframe (Delicate, low opacity outer mesh) */}
      <mesh scale={1.4}>
        <icosahedronGeometry args={[1, 1]} />
        <meshBasicMaterial 
          color="#e25822" 
          wireframe 
          transparent 
          opacity={0.08} 
        />
      </mesh>
    </group>
  );
}

const FloatingCube = () => {
  return (
    <div style={{ width: '100%', height: '100%' }}>
      <Canvas gl={{ alpha: true, antialias: false }} dpr={[1, 1.5]}>
        
        <PerspectiveCamera makeDefault position={[0, 0, 7.5]} fov={28} />
        
        {/* Soft lighting */}
        <ambientLight intensity={0.4} />
        
        {/* Warm accents rather than cyber cyan */}
        <spotLight position={[5, 2, 5]} angle={0.25} penumbra={1} intensity={6} color="#e25822" />
        <pointLight position={[-5, -2, -5]} intensity={3} color="#ffa17a" />

        <Float speed={1.2} rotationIntensity={0.3} floatIntensity={0.3}>
          <CyberCore />
        </Float>
        
        {/* Monochromatic warm particles, lower count for elegance and performance */}
        <Sparkles 
          count={15} 
          scale={3.5} 
          size={1.5} 
          speed={0.2} 
          opacity={0.3} 
          color="#ffb84d" 
        />
        
        <Environment preset="city" environmentIntensity={0.08} />

        <EffectComposer disableNormalPass>
          <Bloom 
            luminanceThreshold={1.4} 
            mipmapBlur 
            intensity={0.4} 
            radius={0.3} 
          />
        </EffectComposer>

      </Canvas>
    </div>
  );
};

export default FloatingCube;