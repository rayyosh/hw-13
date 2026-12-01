import React from 'react';
import Hero from './components/Hero';
import Bestsellers from './components/Bestsellers';

function App() {
  return (
    <div style={{ fontFamily: 'sans-serif', backgroundColor: '#fafafa', minHeight: '100vh', padding: '10px' }}>
      <Hero />
      <Bestsellers />
    </div>
  );
}

export default App;