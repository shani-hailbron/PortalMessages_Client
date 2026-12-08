import React from 'react';
import './FilterChip.css';

const FilterChip = ({ label, selected = false, onClick }) => (
  <button
    type="button"
    className={`filter-chip${selected ? ' filter-chip--selected' : ''}`}
    aria-pressed={selected}
    onClick={onClick}
  >
    {label}
  </button>
);

export default FilterChip;
