import React from 'react';

const SortHeader = ({ label, field, sortBy, sortOrder, onSort }) => {
  const isActive = sortBy === field;
  return (
    <th onClick={() => onSort(field)} style={{ cursor: 'pointer' }}>
      <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
        {label}
        <span style={{ color: isActive ? 'var(--accent2)' : 'var(--text3)', fontSize: 11 }}>
          {isActive ? (sortOrder === 'asc' ? '↑' : '↓') : '↕'}
        </span>
      </span>
    </th>
  );
};

export default SortHeader;
