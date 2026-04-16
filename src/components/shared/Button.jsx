import React from 'react';
import './Button.css'; // Assuming we style it using CSS or global classes

export const Button = ({ children, variant = 'primary', className = '', ...props }) => {
  const baseClass = "btn";
  const variantClass = variant === 'primary' ? 'btn-primary' : variant === 'secondary' ? 'btn-secondary' : 'btn-outline';
  
  return (
    <button className={`${baseClass} ${variantClass} ${className}`} {...props}>
      {children}
    </button>
  );
};
