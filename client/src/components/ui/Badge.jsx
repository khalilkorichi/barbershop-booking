import React from 'react';

const Badge = ({ children, color = '#F59E0B', variant = 'filled', className = '' }) => {
  const styles = variant === 'filled'
    ? { backgroundColor: `${color}20`, color: color, borderColor: `${color}40` }
    : { borderColor: color, color: color };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${className}`}
      style={styles}
    >
      {children}
    </span>
  );
};

export default Badge;
