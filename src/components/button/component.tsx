
import React, { useState } from 'react';

export default function Button() {
  const [isHovered, setIsHovered] = React.useState(false);

  const handleMouseOver = () => {
    setIsHovered(true);
  };

  const handleMouseOut = () => {
    setIsHovered(false);
  };

  return (
    <button
      className={`py-2 px-4 bg-blue-500 hover:bg-blue-700 text-white font-bold rounded ${isHovered ? 'shadow-md' : ''}`}
      onMouseOver={handleMouseOver}
      onMouseOut={handleMouseOut}
    >
      Test8
    </button>
  );
}
