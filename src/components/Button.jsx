import React from 'react';

export default function Button({ onClick }) {
  return (
    <button className="btn" onClick={onClick}>
      <span>Search</span>
    </button>
  );
}
