import React from 'react';
import { motion } from 'framer-motion';
import { getBusyLevelInfo } from '../../utils/busyLevelCalc';

const LiveStatusBadge = ({ busyLevel }) => {
  const level = busyLevel?.level || 'low';
  const percentage = busyLevel?.percentage || 0;
  const info = getBusyLevelInfo(level);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full glass"
    >
      {/* Pulsing dot */}
      <span className="relative flex h-3 w-3">
        <span
          className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
          style={{ backgroundColor: info.color }}
        />
        <span
          className="relative inline-flex rounded-full h-3 w-3"
          style={{ backgroundColor: info.color }}
        />
      </span>

      <span className="text-sm font-semibold text-text-primary">
        الحالة الآن:
      </span>

      <span
        className="text-sm font-bold"
        style={{ color: info.color }}
      >
        {info.emoji} {info.label}
      </span>

      {percentage > 0 && (
        <span className="text-xs text-text-muted">({percentage}%)</span>
      )}
    </motion.div>
  );
};

export default LiveStatusBadge;
