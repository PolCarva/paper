import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function InputScene({ onCalculate }) {
  const [distance, setDistance] = useState('');
  const [unit, setUnit] = useState('meters');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (distance && !isNaN(distance)) {
      onCalculate(parseFloat(distance), unit);
    }
  };

  return (
    <motion.div 
      className="content-layer"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
    >
      <div style={{ maxWidth: '500px', width: '100%', textAlign: 'left', zIndex: 10 }}>
        <h1 className="display-hero" style={{ marginBottom: '40px' }}>TARGET DISTANCE</h1>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <input
            type="number"
            className="ghost-input"
            placeholder="ENTER VALUE (E.G., 384400)"
            value={distance}
            onChange={(e) => setDistance(e.target.value)}
            required
            min="0"
            step="any"
          />
          <div style={{ display: 'flex', gap: '10px' }}>
            <button
              type="button"
              className="ghost-button"
              style={{ flex: 1, borderColor: unit === 'meters' ? 'var(--spectral-white)' : 'var(--ghost-border)' }}
              onClick={() => setUnit('meters')}
            >
              METERS
            </button>
            <button
              type="button"
              className="ghost-button"
              style={{ flex: 1, borderColor: unit === 'kilometers' ? 'var(--spectral-white)' : 'var(--ghost-border)' }}
              onClick={() => setUnit('kilometers')}
            >
              KILOMETERS
            </button>
          </div>
          <button type="submit" className="ghost-button" style={{ marginTop: '20px' }}>
            CALCULATE FOLDS
          </button>
        </form>
      </div>
    </motion.div>
  );
}
