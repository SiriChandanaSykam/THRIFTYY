import { useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sphere, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

// Animated 3D dress form / abstract sculpture
const DressForm = () => {
  const meshRef = useRef();
  const ringRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.y = t * 0.3;
      meshRef.current.position.y = Math.sin(t * 0.5) * 0.1;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.2;
      ringRef.current.rotation.x = Math.sin(t * 0.4) * 0.3;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.5}>
      <group>
        {/* Main body - torso silhouette */}
        <mesh ref={meshRef} position={[0, 0, 0]} castShadow>
          <Sphere args={[1.1, 64, 64]}>
            <MeshDistortMaterial
              color="#a855f7"
              attach="material"
              distort={0.35}
              speed={2}
              roughness={0.1}
              metalness={0.6}
              transparent
              opacity={0.85}
            />
          </Sphere>
        </mesh>

        {/* Orbiting ring */}
        <mesh ref={ringRef} position={[0, 0, 0]}>
          <torusGeometry args={[1.6, 0.04, 16, 100]} />
          <meshStandardMaterial
            color="#c084fc"
            metalness={0.8}
            roughness={0.2}
            transparent
            opacity={0.7}
          />
        </mesh>

        {/* Small orbiting sphere */}
        <mesh position={[1.6, 0, 0]}>
          <sphereGeometry args={[0.12, 32, 32]} />
          <meshStandardMaterial color="#e879f9" metalness={0.9} roughness={0.1} />
        </mesh>

        {/* Second ring */}
        <mesh rotation={[Math.PI / 3, 0, 0]}>
          <torusGeometry args={[1.9, 0.02, 16, 100]} />
          <meshStandardMaterial
            color="#8b5cf6"
            metalness={0.7}
            roughness={0.3}
            transparent
            opacity={0.4}
          />
        </mesh>

        {/* Core gem */}
        <mesh position={[0, 0, 0]}>
          <octahedronGeometry args={[0.5]} />
          <meshStandardMaterial
            color="#ffffff"
            metalness={1}
            roughness={0}
            transparent
            opacity={0.6}
          />
        </mesh>
      </group>
    </Float>
  );
};

const HeroCanvas = () => {
  return (
    <Canvas
      camera={{ position: [0, 0, 4], fov: 60 }}
      style={{ background: 'transparent' }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 5, 5]} intensity={1.2} color="#ffffff" />
      <pointLight position={[-5, -5, -5]} intensity={0.5} color="#c084fc" />
      <pointLight position={[5, -3, 0]} intensity={0.4} color="#818cf8" />

      <Suspense fallback={null}>
        <DressForm />
      </Suspense>

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        enableRotate={true}
        autoRotate={false}
        maxPolarAngle={Math.PI * 0.6}
        minPolarAngle={Math.PI * 0.4}
      />
    </Canvas>
  );
};

// Fallback for mobile or errors
const FallbackHero = () => (
  <div className="w-full h-full flex items-center justify-center">
    <div className="relative w-64 h-64">
      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-300 to-violet-500 animate-pulse opacity-60" />
      <div className="absolute inset-4 rounded-full bg-gradient-to-tr from-pink-300 to-purple-400 animate-blob" />
      <div className="absolute inset-8 rounded-full bg-white/40 backdrop-blur-sm" />
    </div>
  </div>
);

const Hero3D = () => {
  const isMobile = window.innerWidth < 768;
  
  if (isMobile) return <FallbackHero />;

  return (
    <div className="w-full h-full">
      <Suspense fallback={<FallbackHero />}>
        <HeroCanvas />
      </Suspense>
    </div>
  );
};

export default Hero3D;
