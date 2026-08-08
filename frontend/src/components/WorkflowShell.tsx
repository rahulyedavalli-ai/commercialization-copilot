import AutoAwesomeRounded from '@mui/icons-material/AutoAwesomeRounded';
import CheckRounded from '@mui/icons-material/CheckRounded';
import { Box, ButtonBase, Chip, Container, Stack, Typography } from '@mui/material';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';

import { useWorkflow } from '../workflow/WorkflowContext';

const steps = [
  { label: 'Customer Research', path: '/' },
  { label: 'VOC Insights', path: '/insights' },
  { label: 'Executive Recommendation', path: '/recommendation' },
];

export function WorkflowShell() {
  const location = useLocation();
  const navigate = useNavigate();
  const { result } = useWorkflow();
  const active = Math.max(0, steps.findIndex((step) => step.path === location.pathname));

  return (
    <Box sx={{ minHeight: '100vh', background: 'radial-gradient(circle at 85% 0%, #dcebe5 0, transparent 28%), #f4f1e9' }}>
      <Box component="header" sx={{ borderBottom: '1px solid', borderColor: 'rgba(24,40,36,.12)', bgcolor: 'rgba(255,253,248,.82)', backdropFilter: 'blur(14px)' }}>
        <Container maxWidth="xl" sx={{ py: 2 }}>
          <Stack direction={{ xs: 'column', md: 'row' }} gap={2} alignItems={{ md: 'center' }} justifyContent="space-between">
            <Stack direction="row" spacing={1.5} alignItems="center">
              <Box sx={{ width: 38, height: 38, borderRadius: 2.5, bgcolor: 'primary.main', color: 'white', display: 'grid', placeItems: 'center' }}>
                <AutoAwesomeRounded fontSize="small" />
              </Box>
              <Box>
                <Typography fontWeight={850} letterSpacing="-.02em">Commercialization Copilot</Typography>
                <Typography variant="caption" color="text.secondary">Evidence to executive decision</Typography>
              </Box>
            </Stack>
            <Chip label="Synthetic data · Stateless prototype" size="small" variant="outlined" />
          </Stack>
        </Container>
      </Box>

      <Container maxWidth="xl" sx={{ pt: 3 }}>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1} aria-label="Workflow progress">
          {steps.map((step, index) => {
            const unlocked = index === 0 || Boolean(result);
            const completed = index < active;
            const selected = index === active;
            return (
              <ButtonBase
                key={step.path}
                disabled={!unlocked}
                onClick={() => navigate(step.path)}
                sx={{
                  justifyContent: 'flex-start',
                  gap: 1.2,
                  px: 1.7,
                  py: 1.1,
                  borderRadius: 2.5,
                  color: selected ? 'primary.dark' : 'text.secondary',
                  bgcolor: selected ? 'rgba(21,91,85,.10)' : 'transparent',
                  opacity: unlocked ? 1 : 0.45,
                }}
              >
                <Box sx={{ width: 25, height: 25, borderRadius: '50%', bgcolor: completed || selected ? 'primary.main' : 'rgba(24,40,36,.12)', color: 'white', display: 'grid', placeItems: 'center', fontSize: 12, fontWeight: 800 }}>
                  {completed ? <CheckRounded sx={{ fontSize: 16 }} /> : index + 1}
                </Box>
                <Typography variant="body2" fontWeight={750}>{step.label}</Typography>
              </ButtonBase>
            );
          })}
        </Stack>
      </Container>
      <Outlet />
      <Container component="footer" maxWidth="xl" sx={{ py: 4 }}>
        <Typography variant="caption" color="text.secondary">
          Independent personal prototype · Fictional research only · Human judgment required
        </Typography>
      </Container>
    </Box>
  );
}

