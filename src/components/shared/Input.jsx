import React from 'react';

export const Input = ({ label, className = '', ...props }) => {
  return (
    <div className={`form-group ${className}`}>
      {label && <label className="form-label">{label}</label>}
      <input className="form-input" {...props} />
    </div>
  );
};

export const TextArea = ({ label, className = '', ...props }) => {
  return (
    <div className={`form-group ${className}`}>
      {label && <label className="form-label">{label}</label>}
      <textarea className="form-input" {...props} />
    </div>
  );
};
