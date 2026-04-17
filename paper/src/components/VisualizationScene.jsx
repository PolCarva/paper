import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';

export default function VisualizationScene({ distanceInMeters, onReset, onHeightChange }) {
  const paperThickness = 0.0001; // meters
  const requiredFolds = Math.max(0, Math.ceil(Math.log2(distanceInMeters / paperThickness)));
  
  const [currentFold, setCurrentFold] = useState(0);
  const currentHeight = paperThickness * Math.pow(2, currentFold);

  useEffect(() => {
    onHeightChange(currentHeight);
    
    if (currentFold < requiredFolds) {
      const timer = setTimeout(() => {
        setCurrentFold(prev => prev + 1);
      }, Math.max(300, 4000 / requiredFolds)); // Slower animation
      return () => clearTimeout(timer);
    }
  }, [currentFold, requiredFolds, currentHeight, onHeightChange]);

  const progress = requiredFolds === 0 ? 1 : currentFold / requiredFolds;

  return (
    <motion.div 
      className="content-layer"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
      style={{ justifyContent: 'space-between', padding: '40px 24px', position: 'relative' }}
    >
      {/* Top Header */}
      <div style={{ width: '100%', display: 'flex', justifyContent: 'flex-start', zIndex: 10 }}>
        <button className="ghost-button" onClick={onReset} style={{ padding: '10px 20px', display: 'flex', alignItems: 'center', gap: '10px', borderRadius: '4px' }}>
          <ArrowLeft size={16} /> NEW TARGET
        </button>
      </div>

      <div style={{ display: 'flex', width: '100%', maxWidth: '1200px', flex: 1, zIndex: 10, alignItems: 'center' }}>
        {/* Main Info */}
        <div style={{ flex: 1, textAlign: 'left', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <motion.h2 
            key={currentFold}
            initial={{ scale: 1.05, opacity: 0.5 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.2 }}
            className="display-hero" 
            style={{ fontSize: '6rem', marginBottom: '10px' }}
          >
            {currentFold}
          </motion.h2>
          <p className="caption-bold" style={{ marginBottom: '60px' }}>FOLDS</p>

          <h3 className="display-hero" style={{ fontSize: '2.5rem', marginBottom: '10px' }}>
            {currentHeight < 1000 
              ? currentHeight.toFixed(4) + ' M' 
              : (currentHeight / 1000).toLocaleString(undefined, {maximumFractionDigits: 2}) + ' KM'}
          </h3>
          <p className="caption-bold">CURRENT HEIGHT</p>
        </div>

        {/* 3D Representation */}
        <div style={{ flex: 1, height: '100%', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', perspective: '1200px', paddingBottom: '40px' }}>
           <div style={{ width: '150px', height: '60vh', position: 'relative', display: 'flex', alignItems: 'flex-end', transformStyle: 'preserve-3d', transform: 'rotateX(15deg) rotateY(-25deg)' }}>
             {/* The 3D growing block */}
             <motion.div
                style={{ 
                  width: '100%',
                  background: 'rgba(240, 240, 250, 0.85)',
                  boxShadow: '0 0 30px rgba(240,240,250,0.4)',
                  transformOrigin: 'bottom',
                  transformStyle: 'preserve-3d',
                  position: 'relative'
                }}
                animate={{ height: `${Math.max(1, progress * 100)}%` }}
                transition={{ type: 'spring', stiffness: 50, damping: 15 }}
             >
                {/* 3D Right Side */}
                <div style={{ 
                  position: 'absolute', 
                  top: 0, 
                  right: '-40px', 
                  width: '40px', 
                  height: '100%', 
                  background: 'rgba(180, 180, 195, 0.8)', 
                  transformOrigin: 'left', 
                  transform: 'rotateY(90deg)' 
                }} />
                {/* 3D Top Side */}
                <div style={{ 
                  position: 'absolute', 
                  top: '-40px', 
                  left: 0, 
                  width: '100%', 
                  height: '40px', 
                  background: 'rgba(255, 255, 255, 0.95)', 
                  transformOrigin: 'bottom', 
                  transform: 'rotateX(90deg)' 
                }} />
             </motion.div>
           </div>
        </div>
      </div>

      {/* Visual Indicator of Progress */}
      <div style={{ width: '100%', maxWidth: '1200px', zIndex: 10 }}>
        <div style={{ width: '100%', height: '2px', background: 'var(--ghost-surface)', position: 'relative' }}>
          <motion.div 
            style={{ position: 'absolute', top: 0, left: 0, height: '100%', background: 'var(--spectral-white)' }}
            animate={{ width: `${Math.max(1, progress * 100)}%` }}
            transition={{ type: 'spring', stiffness: 50 }}
          />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '10px' }}>
          <span className="micro">0 FOLDS</span>
          <span className="micro">TARGET: {distanceInMeters >= 1000 ? (distanceInMeters / 1000).toFixed(2) + ' KM' : distanceInMeters + ' M'}</span>
        </div>
      </div>
    </motion.div>
  );
}
