'use client';

import React from 'react';

export default function Table() {
  const tableData = [
    { id: 1, name: 'John Doe', age: 30 },
    { id: 2, name: 'Jane Doe', age: 25 },
    { id: 3, name: 'Bob Smith', age: 40 },
  ];

  return (
    <table className="w-full table-auto border-collapse border border-gray-400">
      <thead className="bg-gray-100">
        <tr>
          <th className="px-4 py-2 border border-gray-400">ID</th>
          <th className="px-4 py-2 border border-gray-400">Name</th>
          <th className="px-4 py-2 border border-gray-400">Age</th>
        </tr>
      </thead>
      <tbody>
        {tableData.map((row) => (
          <tr key={row.id}>
            <td className="px-4 py-2 border border-gray-400">{row.id}</td>
            <td className="px-4 py-2 border border-gray-400">{row.name}</td>
            <td className="px-4 py-2 border border-gray-400">{row.age}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
