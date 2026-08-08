import { Chip } from '@mui/material';
import type { ConfidenceLevel } from '../types';

const colorByLevel = {
  high: { color: '#155b55', backgroundColor: '#d9eee9' },
  medium: { color: '#8a4a1d', backgroundColor: '#fae5d4' },
  low: { color: '#8c3535', backgroundColor: '#f6dddd' },
};

export function ConfidenceIndicator({ level, compact = false }: { level: ConfidenceLevel; compact?: boolean }) {
  return (
    <Chip
      size="small"
      label={compact ? level : level + ' confidence'}
      sx={{ ...colorByLevel[level], textTransform: 'capitalize' }}
    />
  );
}

