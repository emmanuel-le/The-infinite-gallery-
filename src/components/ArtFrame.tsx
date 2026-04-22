/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Image, Text, useCursor } from '@react-three/drei';
import * as THREE from 'three';
import { Artwork } from '../types';

interface ArtFrameProps {
  artwork: Artwork;
  isActive: boolean;
  onSelect: (id: string) => void;
}

export default function ArtFrame({ artwork, isActive, onSelect }: ArtFrameProps) {
  const meshRef = useRef<THREE.Group>(null!);
  const [hovered, setHovered] = useState(false);
  useCursor(hovered);

  useFrame((state) => {
    if (!meshRef.current) return;
    
    // Subtle floating effect
    const time = state.clock.getElapsedTime();
    meshRef.current.position.y = artwork.position[1] + Math.sin(time + artwork.position[0]) * 0.05;
    
    // Highlight glow logic could be added here
  });

  return (
    <group 
      ref={meshRef} 
      position={new THREE.Vector3(...artwork.position)} 
      rotation={new THREE.Euler(...artwork.rotation)}
      onClick={() => onSelect(artwork.id)}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      {/* Frame Background */}
      <mesh position={[0, 0, -0.05]}>
        <planeGeometry args={[4.2, 4.2]} />
        <meshStandardMaterial 
          color="#1a1a1a" 
          metalness={0.8} 
          roughness={0.2} 
          emissive={isActive ? "#333" : "#000"}
        />
      </mesh>

      {/* The Art Piece */}
      <Image 
        url={artwork.url} 
        transparent 
        opacity={1} 
        scale={[4, 4]} 
      />

      {/* Spatial Caption BEHIND the image */}
      <Text
        position={[0, 0, -1.5]}
        fontSize={0.4}
        color="white"
        maxWidth={8}
        lineHeight={1.2}
        font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuGKYMZhrib2Bg-4.ttf"
        anchorX="center"
        anchorY="middle"
        textAlign="center"
        fillOpacity={0.05}
      >
        {artwork.fiction.toUpperCase()}
      </Text>

      {/* Title Label */}
      <Text
        position={[0, -2.4, 0]}
        fontSize={0.15}
        color="white"
        font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuGKYMZhrib2Bg-4.ttf"
        anchorX="center"
        anchorY="middle"
      >
        {artwork.title.toUpperCase()}
      </Text>

      {/* Artist Label */}
      <Text
        position={[0, -2.65, 0]}
        fontSize={0.1}
        color="#888"
        font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuGKYMZhrib2Bg-4.ttf"
        anchorX="center"
        anchorY="middle"
      >
        BY {artwork.artist.toUpperCase()}
      </Text>

      {/* Decorative Border Glow */}
      {isActive && (
        <mesh position={[0, 0, -0.1]}>
          <planeGeometry args={[4.5, 4.5]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.1} />
        </mesh>
      )}
    </group>
  );
}
