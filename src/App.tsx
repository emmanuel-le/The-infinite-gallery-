/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useCallback, useEffect, useMemo } from 'react';
import Gallery3D from './components/Gallery3D';
import StoryHUD from './components/StoryHUD';
import Soundscape from './components/Soundscape';
import { ARTWORKS } from './constants';
import { Artwork } from './types';

export default function App() {
  const [userArtworks, setUserArtworks] = useState<Artwork[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isAutoTour, setIsAutoTour] = useState(true);
  const [isMuted, setIsMuted] = useState(true); // Default to muted to respect autoplay policies
  const [audioProfile, setAudioProfile] = useState<'LDAC' | 'BASS_UP' | 'SPATIAL_360'>('LDAC');
  
  // Combine lists
  const allArtworks = useMemo(() => [...ARTWORKS, ...userArtworks], [userArtworks]);

  // Filter based on search
  const filteredArtworks = useMemo(() => {
    if (!searchQuery) return allArtworks;
    const query = searchQuery.toLowerCase();
    return allArtworks.filter(a => 
      a.title.toLowerCase().includes(query) || 
      a.artist.toLowerCase().includes(query) ||
      a.fiction.toLowerCase().includes(query)
    );
  }, [allArtworks, searchQuery]);

  const [currentArtwork, setCurrentArtwork] = useState<Artwork | null>(ARTWORKS[0]);

  const handleNext = useCallback(() => {
    if (filteredArtworks.length === 0) {
      setCurrentIdx(0);
      setCurrentArtwork(null);
      return;
    }
    const nextIdx = (currentIdx + 1) % filteredArtworks.length;
    
    // Safety check for index out of bounds
    const safeIdx = isNaN(nextIdx) ? 0 : nextIdx;
    
    setCurrentIdx(safeIdx);
    setCurrentArtwork(filteredArtworks[safeIdx] || null);
  }, [currentIdx, filteredArtworks]);

  // Ensure current artwork is valid when filter changes
  useEffect(() => {
    if (filteredArtworks.length > 0) {
      // Find current artwork in the new filtered list
      const matchingArt = filteredArtworks.find(a => a.id === currentArtwork?.id);
      if (!matchingArt) {
        setCurrentArtwork(filteredArtworks[0]);
        setCurrentIdx(0);
      } else {
        // Sync index if it changed due to filtering
        setCurrentIdx(filteredArtworks.indexOf(matchingArt));
      }
    } else {
      setCurrentArtwork(null);
      setCurrentIdx(0);
    }
  }, [filteredArtworks, currentArtwork?.id]);

  const handleSelect = (id: string | null) => {
    if (!id) {
      setCurrentArtwork(null);
      setIsAutoTour(false);
      return;
    }
    const idx = filteredArtworks.findIndex(a => a.id === id);
    if (idx !== -1) {
      setCurrentIdx(idx);
      setCurrentArtwork(filteredArtworks[idx]);
    }
    setIsAutoTour(false);
  };

  const handleUpload = (file: File) => {
    // 5MB limit check to prevent memory-related performance degradation
    if (file.size > 5 * 1024 * 1024) {
      console.warn("Artifact exceeds integration limit (5MB). Access denied.");
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => console.error("Integrity failure during artifact scanning.");
    reader.onload = (e) => {
      try {
        if (!e.target?.result) throw new Error("Null result");
        
        const newArt: Artwork = {
          id: `user-${Date.now()}`,
          url: e.target.result as string,
          title: "Personal Artifact",
          artist: "Guest Contributor",
          description: "A newly integrated memory in the Artheia system.",
          fiction: "A vision uploaded from the external world. It resonates with a frequencies unknown to the original core.",
          position: [
            (Math.random() - 0.5) * 40,
            (Math.random() - 0.5) * 5,
            (Math.random() - 0.5) * 40
          ],
          rotation: [0, Math.random() * Math.PI * 2, 0],
          isUserUploaded: true
        };
        setUserArtworks(prev => [...prev, newArt]);
        setCurrentArtwork(newArt);
        setIsAutoTour(false);
      } catch (err) {
        console.error("Critical error during artifact integration:", err);
      }
    };
    reader.readAsDataURL(file);
  };

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isAutoTour && filteredArtworks.length > 0) {
      interval = setInterval(() => {
        handleNext();
      }, 12000);
    }
    return () => clearInterval(interval);
  }, [isAutoTour, handleNext, filteredArtworks.length]);

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#050505] font-sans selection:bg-white selection:text-black">
      {/* 3D Scene */}
      <div className="absolute inset-0 z-0">
        <Gallery3D 
          artworks={filteredArtworks}
          currentArtwork={currentArtwork} 
          onSelect={handleSelect}
        />
      </div>

      {/* Overlay UI */}
      <StoryHUD 
        artwork={currentArtwork} 
        onNext={handleNext}
        isAutoTour={isAutoTour}
        onToggleAuto={() => setIsAutoTour(!isAutoTour)}
        onSearch={setSearchQuery}
        onUpload={handleUpload}
        isMuted={isMuted}
        onToggleMute={() => setIsMuted(!isMuted)}
        activeProfile={audioProfile}
        onSetProfile={setAudioProfile}
      />

      <Soundscape 
        mood={currentArtwork?.audioMood || 'default'} 
        isMuted={isMuted} 
        activeProfile={audioProfile}
      />

      {/* Subtle Grain Overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[url('https://grain-y.com/assets/img/grain-dark.png')] z-30 mix-blend-overlay" />
    </div>
  );
}
