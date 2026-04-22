/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Canvas, useFrame } from '@react-three/fiber';
import { 
  PerspectiveCamera, 
  Environment, 
  OrbitControls, 
  Float, 
  Stars,
  ContactShadows,
  MeshReflectorMaterial
} from '@react-three/drei';
import { Suspense, useState, useRef, useEffect } from 'react';
import * as THREE from 'three';
import ArtFrame from './ArtFrame';
import { ARTWORKS } from '../constants';
import { Artwork } from '../types';

interface Gallery3DProps {
  artworks: Artwork[];
  currentArtwork: Artwork | null;
  onSelect: (id: string | null) => void;
}

function CameraController({ targetPosition, targetRotation, isAuto }: { 
  targetPosition: THREE.Vector3, 
  targetRotation: THREE.Euler,
  isAuto: boolean
}) {
  const defaultPos = new THREE.Vector3(0, 0, 15);
  const defaultRot = new THREE.Euler(0, 0, 0);

  useFrame((state) => {
    if (!state.camera) return;
    
    const step = 0.03;
    
    // Choose between home position and artwork position
    const goalPos = targetPosition || defaultPos;
    const goalRot = targetRotation || defaultRot;

    // Smoother lerping
    state.camera.position.lerp(goalPos, step);
    
    // Rotation handling
    if (isAuto && goalRot) {
      state.camera.quaternion.slerp(new THREE.Quaternion().setFromEuler(goalRot), step);
    }
    
    // Continuous subtle movement to keep it "alive" - with safety clamping
    const time = state.clock.getElapsedTime();
    state.camera.position.y += Math.sin(time * 0.5) * 0.001;
    state.camera.position.x += Math.cos(time * 0.3) * 0.001;
  });

  return null;
}

export default function Gallery3D({ artworks, currentArtwork, onSelect }: Gallery3DProps) {
  const [targetPos, setTargetPos] = useState(new THREE.Vector3(0, 0, 15));
  const [targetRot, setTargetRot] = useState(new THREE.Euler(0, 0, 0));

  useEffect(() => {
    if (currentArtwork) {
      // Calculate a position slightly in front of the artwork
      const offset = 4.5;
      const pos = new THREE.Vector3(...currentArtwork.position);
      const rot = new THREE.Euler(...currentArtwork.rotation);
      
      // Calculate forward direction based on rotation
      const direction = new THREE.Vector3(0, 0, 1).applyEuler(rot);
      pos.add(direction.multiplyScalar(offset));
      
      setTargetPos(pos);
      setTargetRot(rot);
    } else {
      setTargetPos(new THREE.Vector3(0, 0, 15));
      setTargetRot(new THREE.Euler(0, 0, 0));
    }
  }, [currentArtwork]);

  return (
    <div className="w-full h-full bg-[#050505]">
      <Canvas shadows dpr={[1, 2]}>
        <color attach="background" args={["#050505"]} />
        <PerspectiveCamera makeDefault position={[0, 5, 20]} fov={45} />
        <CameraController targetPosition={targetPos} targetRotation={targetRot} isAuto={!!currentArtwork} />
        
        <Suspense fallback={null}>
          <Environment preset="night" />
          <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
          
          <ambientLight intensity={0.2} />
          <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
          
          <group position={[0, -2, 0]}>
            {/* Gallery Floor */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.1, 0]} receiveShadow>
              <planeGeometry args={[100, 100]} />
              <MeshReflectorMaterial
                blur={[300, 100]}
                resolution={2048}
                mixBlur={1}
                mixStrength={40}
                roughness={1}
                depthScale={1.2}
                minDepthThreshold={0.4}
                maxDepthThreshold={1.4}
                color="#050505"
                metalness={0.5}
              />
            </mesh>
            
            {/* Decorative Pillars / Architecture */}
            <ArtArchitecture />

            {/* Dynamic Artworks */}
            {artworks.map((art) => (
              <ArtFrame 
                key={art.id} 
                artwork={art} 
                isActive={currentArtwork?.id === art.id}
                onSelect={(id) => onSelect(id)}
              />
            ))}
          </group>

          <ContactShadows position={[0, -2.1, 0]} opacity={0.4} scale={20} blur={2.4} far={10} />
        </Suspense>

        {!currentArtwork && <OrbitControls enablePan={false} minDistance={5} maxDistance={25} autoRotate autoRotateSpeed={0.5} />}
      </Canvas>
    </div>
  );
}

function ArtArchitecture() {
  return (
    <group>
      {/* Central focus light */}
      <spotLight position={[0, 10, 0]} intensity={2} angle={0.5} penumbra={1} castShadow color="#ffffff" />
      
      {/* Symbolic minimalist pillars */}
      {[...Array(12)].map((_, i) => {
        const angle = (i / 12) * Math.PI * 2;
        const radius = 25;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        return (
          <mesh key={i} position={[x, 4, z]}>
            <boxGeometry args={[0.2, 12, 0.2]} />
            <meshStandardMaterial color="#111" metalness={0.9} roughness={0.1} />
          </mesh>
        );
      })}
    </group>
  );
}
