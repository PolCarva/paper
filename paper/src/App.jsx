import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import InputScene from './components/InputScene';
import VisualizationScene from './components/VisualizationScene';
import './index.css';

const BACKGROUNDS = {
  ground: 'https://images.unsplash.com/photo-1541185933-ef5d8ed016c2?auto=format&fit=crop&w=2000&q=80',
  atmosphere: 'https://images.unsplash.com/photo-1509803874385-db7c23652552?auto=format&fit=crop&w=2000&q=80',
  orbit: 'https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?auto=format&fit=crop&w=2000&q=80',
  space: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=2000&q=80',
  deep_space: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=2000&q=80'
};

export default function App() {
  const [scene, setScene] = useState('input'); // 'input' | 'visualization'
  const [distance, setDistance] = useState(0); // always in meters
  const [currentHeight, setCurrentHeight] = useState(0);

  const handleCalculate = (value, unit) => {
    const meters = unit === 'kilometers' ? value * 1000 : value;
    setDistance(meters);
    setCurrentHeight(0);
    setScene('visualization');
  };

  const handleReset = () => {
    setScene('input');
    setCurrentHeight(0);
  };

  // Determine background based on current height
  let bgImage = BACKGROUNDS.ground;
  if (currentHeight > 1000000) { // > 1,000 km
    bgImage = BACKGROUNDS.deep_space;
  } else if (currentHeight > 100000) { // > 100 km (edge of space)
    bgImage = BACKGROUNDS.space;
  } else if (currentHeight > 10000) { // > 10 km (atmosphere/clouds)
    bgImage = BACKGROUNDS.orbit;
  } else if (currentHeight > 500) { // > 500 m
    bgImage = BACKGROUNDS.atmosphere;
  }

  return (
    <div style={{ position: 'relative', width: '100%', height: '100vh', overflow: 'hidden' }}>
      {/* Background Layer with Crossfade */}
      <AnimatePresence>
        <motion.img
          key={bgImage}
          src={bgImage}
          className="fullscreen-bg"
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 2 }}
        />
      </AnimatePresence>
      <div className="overlay" />

      {/* UI Layer */}
      <AnimatePresence mode="wait">
        {scene === 'input' ? (
          <InputScene key="input" onCalculate={handleCalculate} />
        ) : (
          <VisualizationScene 
            key="visualization" 
            distanceInMeters={distance} 
            onReset={handleReset} 
            onHeightChange={setCurrentHeight}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
