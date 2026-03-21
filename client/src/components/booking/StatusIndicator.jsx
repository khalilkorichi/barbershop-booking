import React from 'react';
import { getBusyLevelInfo } from '../../utils/busyLevelCalc';

const StatusIndicator = ({ level = 'low', size = 'sm' }) => {
  const info = getBusyLevelInfo(level);
  const sizes = {
    sm: 'w-2.5 h-2.5',
    md: 'w-3.5 h-3.5',
    lg: 'w-5 h-5',
  };

  return (
    <span
      className={`inline-block rounded-full ${sizes[size]}`}
      style={{ backgroundColor: info.color }}
      title={info.label}
    />
  );
};

export default StatusIndicator;
