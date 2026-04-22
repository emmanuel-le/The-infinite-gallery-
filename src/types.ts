/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Artwork {
  id: string;
  url: string;
  title: string;
  artist: string;
  description: string;
  fiction: string;
  position: [number, number, number];
  rotation: [number, number, number];
  isUserUploaded?: boolean;
  audioMood?: string;
}

export interface GalleryState {
  currentArtworkId: string | null;
  isAutoTour: boolean;
}
