import React from 'react';

export const Badge = ({ children, color = 'blue', className = '' }) => {
  // Simple inline styles mapped to our defined CSS variables, or custom classes
  return (
    <span className={`badge badge-${color} ${className}`}>
      {children}
    </span>
  );
};
