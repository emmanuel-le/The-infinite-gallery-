/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Artwork } from './types';

export const ARTWORKS: Artwork[] = [
  {
    id: 'renaissance',
    url: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?q=80&w=2000&auto=format&fit=crop',
    title: 'The Alchemist\'s Digital Dream',
    artist: 'Modern Da Vinci',
    description: 'A study on the intersection of ancient alchemy and modern computation.',
    fiction: 'In the year 1492, Leonardo didn\'t just build a flying machine; he built a logic engine. This canvas captures the moment he first saw the glow of a transistor in a candle\'s flame.',
    position: [0, 0, -5],
    rotation: [0, 0, 0],
    audioMood: 'ethereal',
  },
  {
    id: 'cyberpunk',
    url: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2000&auto=format&fit=crop',
    title: 'Neon Garden',
    artist: 'Ether Blossom',
    description: 'Impressionism in the age of fiber optics.',
    fiction: 'The lilies in Neo-Paris don\'t need sunlight. They feed on the excess bandwidth of the city core. This piece was painted by a rogue AI who missed the smell of rain.',
    position: [8, 0, -2],
    rotation: [0, -Math.PI / 3, 0],
    audioMood: 'industrial',
  },
  {
    id: 'surreal',
    url: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?q=80&w=2000&auto=format&fit=crop',
    title: 'Temporal Migration',
    artist: 'Dali.exe',
    description: 'A desert of emerald dust where time itself takes wing.',
    fiction: 'When the Great Clock broke, the minutes didn\'t just stop; they fled. They grew feathers made of rusted gears and flew toward the horizon of the world\'s end.',
    position: [-8, 0, -2],
    rotation: [0, Math.PI / 3, 0],
    audioMood: 'shimmer',
  },
  {
    id: 'minimalist',
    url: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2000&auto=format&fit=crop',
    title: 'The Golden Ascension',
    artist: 'Brutal Harmony',
    description: 'A single point of truth in an architecture of silence.',
    fiction: 'There is a room in the center of the internet where nothing happens. This is the staircase that leads out of it. It costs everything to climb, and yet it weighs nothing.',
    position: [0, 0, 8],
    rotation: [0, Math.PI, 0],
    audioMood: 'void',
  },
  {
    id: 'abstract',
    url: 'https://images.unsplash.com/photo-1549490349-8643362247b5?q=80&w=2000&auto=format&fit=crop',
    title: 'Data Nebula',
    artist: 'The Algorithm',
    description: 'A cosmic view of the collective consciousness.',
    fiction: 'This isn\'t a picture of space. It\'s a snapshot of every "I love you" sent over a fiber optic cable in 2024. The bright centers are weddings; the dark voids are unanswered texts.',
    position: [12, 0, 10],
    rotation: [0, -Math.PI / 1.5, 0],
    audioMood: 'cosmic',
  },
];

export const SOUNDSCAPES = {
  ethereal: 'https://cdn.pixabay.com/audio/2022/10/24/audio_33276cd8fd.mp3', // Soft ambient
  industrial: 'https://cdn.pixabay.com/audio/2021/11/24/audio_83a6064f22.mp3', // Dark synth
  shimmer: 'https://cdn.pixabay.com/audio/2022/10/24/audio_33276cd8fd.mp3', // Alternative ambient
  void: 'https://cdn.pixabay.com/audio/2021/11/24/audio_83a6064f22.mp3', // Deep drone
  cosmic: 'https://cdn.pixabay.com/audio/2022/10/24/audio_33276cd8fd.mp3', // Space texture
  default: 'https://cdn.pixabay.com/audio/2021/11/24/audio_83a6064f22.mp3' // Base drone
};
