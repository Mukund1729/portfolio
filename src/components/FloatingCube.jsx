import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshTransmissionMaterial, Environment, Sparkles, PerspectiveCamera } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';

function CyberCore() {
  const meshRef = useRef();
  
  // Slower, more stable rotation
  useFrame((state, delta) => {
    meshRef.current.rotation.x -= delta * 0.1;
    meshRef.current.rotation.y -= delta * 0.15;
  });

  return (
    <group ref={meshRef}>
      {/* 1. Inner Nucleus (Small & Glowing) */}
      <mesh scale={0.5}>
        <dodecahedronGeometry args={[1, 0]} /> 
        <meshStandardMaterial 
            color="#0ea5e9" 
            emissive="#22d3ee"
            emissiveIntensity={2} // Reduced slightly to prevent whiteout
            toneMapped={false}
        />
      </mesh>

      {/* 2. Glass Shell (Darker & Less Reflective) */}
      <mesh scale={1.1}> 
        <icosahedronGeometry args={[1, 0]} /> 
        <MeshTransmissionMaterial
            backside
            backsideThickness={1}
            thickness={0.5}
            roughness={0.2}       // Increased roughness to stop the "Mirror" look
            transmission={0.95}
            ior={1.5}
            chromaticAberration={0.2}
            anisotropy={1}
            distortion={0.2}
            distortionScale={0.3}
            temporalDistortion={0.1}
            color="#172554"       // Very Dark Blue
            bg="#020617"
        />
      </mesh>
      
      {/* 3. Wireframe (Closer to the shell) */}
      <mesh scale={1.5}>
        <icosahedronGeometry args={[1, 1]} />
        <meshBasicMaterial 
          color="#3b82f6" 
          wireframe 
          transparent 
          opacity={0.1} 
        />
      </mesh>
    </group>
  );
}

const FloatingCube = () => {
  return (
    <div style={{ width: '100%', height: '100%' }}>
      <Canvas gl={{ alpha: true, antialias: false }} dpr={[1, 2]}>
        
        {/* Camera moved back to Z: 7 to make object look smaller */}
        <PerspectiveCamera makeDefault position={[0, 0, 7]} fov={30} />
        
        {/* Soft Ambient Light */}
        <ambientLight intensity={0.5} />
        
        {/* Side Light (Instead of Top) to prevent white glare on top face */}
        <spotLight position={[5, 0, 5]} angle={0.2} penumbra={1} intensity={5} color="#3b82f6" />
        <pointLight position={[-5, -2, -5]} intensity={2} color="#06b6d4" />

        <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
            <CyberCore />
        </Float>
        
        <Sparkles 
            count={30} 
            scale={4} 
            size={2} 
            speed={0.3} 
            opacity={0.4} 
            color="#60a5fa" 
        />
        
        {/* Very low environment intensity to keep it dark */}
        <Environment preset="city" environmentIntensity={0.1} />

        <EffectComposer disableNormalPass>
            <Bloom 
                luminanceThreshold={1.2} 
                mipmapBlur 
                intensity={0.8} 
                radius={0.4} 
            />
        </EffectComposer>

      </Canvas>
    </div>
  );
};

export default FloatingCube;