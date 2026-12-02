import React from 'react';
import { Clock, CheckCircle2, MessageSquareDot } from 'lucide-react';
import type { ItemStatus } from '../types';

interface StatusBadgeProps {
  status: ItemStatus;
  compact?: boolean;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  compact = false,
}) => {
  if (status === 'Menunggu') {
    return (
      <span
        className={`inline-flex items-center gap-1 rounded-md bg-blue-50 text-[#1D4ED8] border border-blue-200/80 font-medium whitespace-nowrap ${
          compact ? 'px-1.5 py-0.5 text-[11px]' : 'px-2.5 py-1 text-xs'
        }`}
      >
        <Clock size={compact ? 11 : 13} strokeWidth={2.2} aria-hidden="true" />
        <span>Menunggu</span>
      </span>
    );
  }

  if (status === 'Sedang Diklaim') {
    return (
      <span
        className={`inline-flex items-center gap-1 rounded-md bg-amber-50 text-amber-800 border border-amber-200/80 font-medium whitespace-nowrap ${
          compact ? 'px-1.5 py-0.5 text-[11px]' : 'px-2.5 py-1 text-xs'
        }`}
      >
        <MessageSquareDot
          size={compact ? 11 : 13}
          strokeWidth={2.2}
          aria-hidden="true"
        />
        <span>Sedang Diklaim</span>
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200/80 font-medium whitespace-nowrap ${
        compact ? 'px-1.5 py-0.5 text-[11px]' : 'px-2.5 py-1 text-xs'
      }`}
    >
      <CheckCircle2
        size={compact ? 11 : 13}
        strokeWidth={2.2}
        aria-hidden="true"
      />
      <span>Selesai/Dikembalikan</span>
    </span>
  );
};
