'use client';

import React from 'react';

export default function Sidebar() {
  return (
    <div className="h-screen w-64 bg-gray-200 p-4">
      <h2 className="text-lg font-bold mb-4">Sidebar</h2>
      <ul>
        <li className="mb-2">
          <a href="#" className="text-blue-600 hover:text-blue-800">
            Link 1
          </a>
        </li>
        <li className="mb-2">
          <a href="#" className="text-blue-600 hover:text-blue-800">
            Link 2
          </a>
        </li>
        <li className="mb-2">
          <a href="#" className="text-blue-600 hover:text-blue-800">
            Link 3
          </a>
        </li>
      </ul>
    </div>
  );
}
