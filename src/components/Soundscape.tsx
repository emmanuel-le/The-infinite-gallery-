/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { SOUNDSCAPES } from '../constants';
import * as THREE from 'three';

interface SoundscapeProps {
  mood: string;
  isMuted: boolean;
  activeProfile: 'LDAC' | 'BASS_UP' | 'SPATIAL_360';
}

export default function Soundscape({ mood, isMuted, activeProfile }: SoundscapeProps) {
  const audioCtxRef = useRef<AudioContext | null>(null);
  const sourcesRef = useRef<{ [key: string]: { 
    element: HTMLAudioElement, 
    gain: GainNode, 
    panner: PannerNode,
    filter: BiquadFilterNode 
  } }>({});
  const currentMoodRef = useRef<string>('default');

  // Initialize Web Audio Graph
  useEffect(() => {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    const ctx = new AudioContextClass();
    audioCtxRef.current = ctx;

    Object.entries(SOUNDSCAPES).forEach(([key, url]) => {
      const audio = new Audio(url);
      audio.loop = true;
      audio.crossOrigin = "anonymous";
      
      const source = ctx.createMediaElementSource(audio);
      const gain = ctx.createGain();
      const panner = ctx.createPanner();
      const filter = ctx.createBiquadFilter();

      // Configure Panner for "Sony 360 Reality" style spatialization
      panner.panningModel = 'HRTF';
      panner.distanceModel = 'inverse';
      panner.refDistance = 1;
      panner.maxDistance = 10000;
      panner.rolloffFactor = 1;

      gain.gain.value = 0;
      
      source.connect(filter);
      filter.connect(panner);
      panner.connect(gain);
      gain.connect(ctx.destination);

      sourcesRef.current[key] = { element: audio, gain, panner, filter };
    });

    return () => {
      ctx.close();
    };
  }, []);

  // Update Audio positions based on Camera (Sony 360 Spatial emulation)
  useFrame((state) => {
    if (isMuted || !audioCtxRef.current) return;

    const listener = audioCtxRef.current.listener;
    const camPos = state.camera.position;
    const camRot = new THREE.Quaternion().setFromEuler(state.camera.rotation);
    const forward = new THREE.Vector3(0, 0, -1).applyQuaternion(camRot);
    const up = new THREE.Vector3(0, 1, 0).applyQuaternion(camRot);

    // Update Listener
    if (listener.positionX) {
      listener.positionX.value = camPos.x;
      listener.positionY.value = camPos.y;
      listener.positionZ.value = camPos.z;
      listener.forwardX.value = forward.x;
      listener.forwardY.value = forward.y;
      listener.forwardZ.value = forward.z;
      listener.upX.value = up.x;
      listener.upY.value = up.y;
      listener.upZ.value = up.z;
    }
  });

  // Handle Profile Processing (Anker BassUp / Sony LDAC EQ)
  useEffect(() => {
    if (!audioCtxRef.current) return;

    Object.values(sourcesRef.current).forEach(({ filter }) => {
      if (activeProfile === 'BASS_UP') {
        filter.type = 'lowshelf';
        filter.frequency.value = 200;
        filter.gain.value = 12; // Heavy bass boost
      } else if (activeProfile === 'LDAC') {
        filter.type = 'peaking';
        filter.frequency.value = 8000;
        filter.gain.value = 4; // High-res clarity boost
      } else {
        filter.type = 'allpass'; // Flat response
      }
    });
  }, [activeProfile]);

  // Crossfading Logic
  useEffect(() => {
    if (isMuted || !audioCtxRef.current) {
        Object.values(sourcesRef.current).forEach(s => s.element.pause());
        return;
    }

    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume();
    }

    const targetMood = mood in SOUNDSCAPES ? mood : 'default';
    if (targetMood === currentMoodRef.current) return;

    const fadeOut = sourcesRef.current[currentMoodRef.current];
    const fadeIn = sourcesRef.current[targetMood];

    if (fadeIn) {
      fadeIn.element.play();
      fadeIn.gain.gain.linearRampToValueAtTime(0.4, audioCtxRef.current.currentTime + 2);
    }

    if (fadeOut) {
      fadeOut.gain.gain.linearRampToValueAtTime(0, audioCtxRef.current.currentTime + 2);
      setTimeout(() => fadeOut.element.pause(), 2000);
    }

    currentMoodRef.current = targetMood;
  }, [mood, isMuted]);

  return null;
}
