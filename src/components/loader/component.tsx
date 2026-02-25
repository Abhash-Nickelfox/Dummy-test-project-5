'use client';

import React from 'react';

export default function Loader() {
  return (
    <div className="flex justify-center items-center h-screen">
      <div className="border-t-transparent border-t-8 border-b-transparent border-b-8 border-l-transparent border-l-8 border-r-transparent border-r-8 rounded-full animate-spin h-24 w-24 border-4 border-gray-600"></div>
    </div>
  );
}
