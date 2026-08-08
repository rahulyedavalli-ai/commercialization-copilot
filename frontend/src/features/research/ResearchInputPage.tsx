import ArrowForwardRounded from '@mui/icons-material/ArrowForwardRounded';
import AutoStoriesRounded from '@mui/icons-material/AutoStoriesRounded';
import RestartAltRounded from '@mui/icons-material/RestartAltRounded';
import { Alert, Box, Button, Chip, Container, Paper, Stack, TextField, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';

import { useWorkflow } from '../../workflow/WorkflowContext';

export function ResearchInputPage() {
  const navigate = useNavigate();
  const { sources, setSources, loading, error, analyze, reset } = useWorkflow();

  const updateSource = (index: number, rawText: string) => {
    setSources(sources.map((source, itemIndex) => itemIndex === index ? { ...source, raw_text: rawText } : source));
  };

  const run = async () => {
    try {
      await analyze();
      navigate('/insights');
    } catch {
      // The workflow context presents the actionable error.
    }
  };

  return (
    <Container maxWidth="xl" sx={{ py: { xs: 4, md: 6 } }}>
      <Box sx={{ maxWidth: 880, mb: 4 }}>
        <Typography variant="overline" color="secondary.main" fontWeight={850} letterSpacing=".12em">Customer research</Typography>
        <Typography variant="h1" sx={{ fontSize: { xs: '2.6rem', md: '4.2rem' }, lineHeight: 1.02, mt: 1, mb: 2 }}>
          Turn customer signals into a decision.
        </Typography>
        <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 720, lineHeight: 1.55, fontWeight: 400 }}>
          Start with fictional interview notes. The copilot structures the voice of customer, exposes evidence gaps, and builds an executive recommendation you can defend.
        </Typography>
      </Box>

      <Stack direction={{ xs: 'column', lg: 'row' }} spacing={3} alignItems="flex-start">
        <Paper variant="outlined" sx={{ p: { xs: 2.5, md: 4 }, flex: 1, width: '100%', borderColor: 'rgba(24,40,36,.14)', boxShadow: '0 22px 60px rgba(24,40,36,.07)' }}>
          <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" gap={2} sx={{ mb: 3 }}>
            <Box>
              <Typography variant="h4" sx={{ fontFamily: 'Georgia, serif' }}>Research workspace</Typography>
              <Typography color="text.secondary">{sources.length} synthetic stakeholder interviews are ready to analyze.</Typography>
              <Chip label="CarePath Connect - fictional scenario" size="small" variant="outlined" sx={{ mt: 1.25 }} />
            </Box>
            <Button startIcon={<RestartAltRounded />} onClick={reset} color="inherit">Restore sample</Button>
          </Stack>
          <Stack spacing={2.5}>
            {sources.map((source, index) => (
              <Box key={source.source_id}>
                <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
                  <AutoStoriesRounded color="primary" fontSize="small" />
                  <Typography fontWeight={800}>{source.title}</Typography>
                  <Typography variant="caption" color="text.secondary">{source.source_id}</Typography>
                </Stack>
                <TextField
                  fullWidth
                  multiline
                  minRows={4}
                  value={source.raw_text}
                  onChange={(event) => updateSource(index, event.target.value)}
                  inputProps={{ 'aria-label': source.title + ' interview notes' }}
                  sx={{ '& .MuiOutlinedInput-root': { alignItems: 'flex-start', bgcolor: '#faf8f2' } }}
                />
              </Box>
            ))}
          </Stack>
          {error ? <Alert severity="error" sx={{ mt: 3 }}>{error}</Alert> : null}
          <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems={{ sm: 'center' }} gap={2} sx={{ mt: 3.5 }}>
            <Typography variant="body2" color="text.secondary">No data is saved. Refreshing clears this session.</Typography>
            <Button variant="contained" size="large" endIcon={<ArrowForwardRounded />} disabled={loading || sources.some((source) => source.raw_text.trim().length < 20)} onClick={run}>
              {loading ? 'Building evidence map…' : 'Analyze customer research'}
            </Button>
          </Stack>
        </Paper>

        <Paper sx={{ width: { xs: '100%', lg: 315 }, p: 3, bgcolor: 'primary.dark', color: 'white' }}>
          <Typography variant="overline" sx={{ color: '#9ed3c8', fontWeight: 850 }}>Phase 1 guardrails</Typography>
          <Typography variant="h5" sx={{ mt: 1, mb: 2 }}>Decision support, not autopilot.</Typography>
          <Stack spacing={2}>
            {['Every conclusion cites source evidence.', 'Missing information remains visible.', 'Human owners make the final investment decision.'].map((item, index) => (
              <Stack key={item} direction="row" spacing={1.5}>
                <Typography sx={{ color: '#9ed3c8', fontWeight: 900 }}>0{index + 1}</Typography>
                <Typography variant="body2" sx={{ lineHeight: 1.55 }}>{item}</Typography>
              </Stack>
            ))}
          </Stack>
        </Paper>
      </Stack>
    </Container>
  );
}
