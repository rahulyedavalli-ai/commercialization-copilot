import CloseRounded from '@mui/icons-material/CloseRounded';
import FormatQuoteRounded from '@mui/icons-material/FormatQuoteRounded';
import { Box, Chip, Divider, Drawer, IconButton, Stack, Typography } from '@mui/material';

import type { EvidenceUnit } from '../types';

export function EvidenceDrawer({ open, onClose, evidenceIds, evidenceUnits }: {
  open: boolean;
  onClose: () => void;
  evidenceIds: string[];
  evidenceUnits: EvidenceUnit[];
}) {
  const visible = evidenceIds
    .map((id) => evidenceUnits.find((unit) => unit.evidence_id === id))
    .filter((unit): unit is EvidenceUnit => Boolean(unit));

  return (
    <Drawer anchor="right" open={open} onClose={onClose} PaperProps={{ sx: { width: { xs: '100%', sm: 480 }, p: 3 } }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <Box>
          <Typography variant="overline" color="primary.main" fontWeight={800}>Source trace</Typography>
          <Typography variant="h5">Supporting evidence</Typography>
        </Box>
        <IconButton onClick={onClose} aria-label="Close evidence"><CloseRounded /></IconButton>
      </Stack>
      <Divider sx={{ my: 2.5 }} />
      <Stack spacing={2}>
        {visible.map((unit) => (
          <Box key={unit.evidence_id} sx={{ p: 2.25, border: '1px solid', borderColor: 'divider', borderRadius: 3, bgcolor: '#faf8f2' }}>
            <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1.25 }}>
              <FormatQuoteRounded color="primary" fontSize="small" />
              <Chip label={unit.evidence_id} size="small" variant="outlined" />
            </Stack>
            <Typography sx={{ lineHeight: 1.7, mb: 1.5 }}>“{unit.text}”</Typography>
            <Typography variant="caption" color="text.secondary">
              {unit.source_title} · {unit.participant_label}
            </Typography>
          </Box>
        ))}
      </Stack>
    </Drawer>
  );
}
