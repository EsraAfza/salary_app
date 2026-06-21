import React, { useState, useEffect } from 'react';
import { Routes } from './config';

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Only run this once on mount to hide the preloader
    const preloader = document.getElementById('preloader');
    if (preloader) {
      preloader.style.display = 'none';
    }
    setLoading(false);
  }, []);

  if (loading) return null; // Keep app hidden until initial load
  return <Routes />;
}

export default App;