import React from 'react';

export default function Button({ onClick }) {
  return (
    <button className="btn" onClick={onClick} aria-label="Search weather">
      <span>🔍</span>
      <span>Search</span>
    </button>
  );
}
