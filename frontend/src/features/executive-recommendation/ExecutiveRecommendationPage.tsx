import ArrowBackRounded from '@mui/icons-material/ArrowBackRounded';
import FactCheckRounded from '@mui/icons-material/FactCheckRounded';
import FormatQuoteRounded from '@mui/icons-material/FormatQuoteRounded';
import RestartAltRounded from '@mui/icons-material/RestartAltRounded';
import { Box, Button, Container, Grid, List, ListItem, ListItemIcon, ListItemText, Paper, Stack, Typography } from '@mui/material';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { ConfidenceIndicator } from '../../components/ConfidenceIndicator';
import { EvidenceDrawer } from '../../components/EvidenceDrawer';
import { MissingInformation } from '../../components/MissingInformation';
import { useWorkflow } from '../../workflow/WorkflowContext';

function DecisionList({ title, items, accent = false }: { title: string; items: string[]; accent?: boolean }) {
  return (
    <Paper variant="outlined" sx={{ p: 3, height: '100%', bgcolor: accent ? 'primary.dark' : 'background.paper', color: accent ? 'white' : 'text.primary' }}>
      <Typography variant="overline" sx={{ color: accent ? '#9ed3c8' : 'secondary.main', fontWeight: 850 }}>{title}</Typography>
      <List disablePadding sx={{ mt: 1.2 }}>
        {items.map((item) => (
          <ListItem disableGutters alignItems="flex-start" key={item} sx={{ py: .75 }}>
            <ListItemIcon sx={{ minWidth: 32, color: accent ? '#9ed3c8' : 'primary.main', mt: .25 }}><FactCheckRounded fontSize="small" /></ListItemIcon>
            <ListItemText primary={item} primaryTypographyProps={{ lineHeight: 1.55 }} />
          </ListItem>
        ))}
      </List>
    </Paper>
  );
}

export function ExecutiveRecommendationPage() {
  const navigate = useNavigate();
  const { result, reset } = useWorkflow();
  const [evidenceOpen, setEvidenceOpen] = useState(false);

  if (!result) return null;
  const recommendation = result.executiveRecommendation;

  const restart = () => {
    reset();
    navigate('/');
  };

  return (
    <Container maxWidth="xl" sx={{ py: { xs: 5, md: 7 } }}>
      <Button startIcon={<ArrowBackRounded />} onClick={() => navigate('/insights')} sx={{ mb: 3, px: 0 }}>Back to VOC insights</Button>

      <Paper sx={{ p: { xs: 3, md: 5 }, bgcolor: 'primary.dark', color: 'white', overflow: 'hidden', position: 'relative' }}>
        <Box sx={{ position: 'absolute', width: 360, height: 360, borderRadius: '50%', bgcolor: 'rgba(158,211,200,.09)', right: -100, top: -180 }} />
        <Stack direction={{ xs: 'column', md: 'row' }} justifyContent="space-between" gap={3} position="relative">
          <Box sx={{ maxWidth: 820 }}>
            <Typography variant="overline" sx={{ color: '#9ed3c8', fontWeight: 850, letterSpacing: '.12em' }}>Executive recommendation</Typography>
            <Typography variant="h2" sx={{ fontSize: { xs: '2.35rem', md: '4rem' }, mt: 1.2, mb: 2 }}>{recommendation.headline}</Typography>
            <Typography sx={{ fontSize: '1.15rem', lineHeight: 1.7, color: 'rgba(255,255,255,.82)' }}>{recommendation.recommendation}</Typography>
          </Box>
          <Stack spacing={1.5} alignItems={{ md: 'flex-end' }}>
            <ConfidenceIndicator level={recommendation.metadata.confidence} />
            <Button variant="outlined" startIcon={<FormatQuoteRounded />} onClick={() => setEvidenceOpen(true)} sx={{ color: 'white', borderColor: 'rgba(255,255,255,.45)', '&:hover': { borderColor: 'white' } }}>
              Review source trace
            </Button>
          </Stack>
        </Stack>
      </Paper>

      <Grid container spacing={2.5} sx={{ mt: .5 }}>
        <Grid item xs={12} md={6}>
          <Paper variant="outlined" sx={{ p: 3.5, height: '100%' }}>
            <Typography variant="overline" color="secondary.main" fontWeight={850}>Recommended investment</Typography>
            <Typography variant="h4" sx={{ mt: 1, mb: 1.5 }}>{recommendation.recommended_investment}</Typography>
            <Typography color="text.secondary">A bounded next step designed to validate the decision before broader investment.</Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} md={6}>
          <Paper variant="outlined" sx={{ p: 3.5, height: '100%' }}>
            <Typography variant="overline" color="secondary.main" fontWeight={850}>Business opportunity</Typography>
            <Typography sx={{ mt: 1, fontSize: '1.1rem', lineHeight: 1.7 }}>{recommendation.business_opportunity}</Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} md={4}><DecisionList title="STRATEGIC RISKS" items={recommendation.strategic_risks} /></Grid>
        <Grid item xs={12} md={4}><DecisionList title="SUCCESS METRICS" items={recommendation.success_metrics} /></Grid>
        <Grid item xs={12} md={4}><DecisionList title="NEXT ACTIONS" items={recommendation.next_actions} accent /></Grid>
      </Grid>

      <Grid container spacing={2.5} sx={{ mt: .5 }}>
        <Grid item xs={12} lg={8}><MissingInformation items={recommendation.metadata.missing_information} /></Grid>
        <Grid item xs={12} lg={4}>
          <Paper variant="outlined" sx={{ p: 2.5 }}>
            <Typography variant="overline" color="text.secondary">Explicit assumptions</Typography>
            {recommendation.metadata.assumptions.map((assumption) => <Typography key={assumption} variant="body2" sx={{ mt: 1, lineHeight: 1.55 }}>• {assumption}</Typography>)}
          </Paper>
        </Grid>
      </Grid>

      <Stack direction="row" justifyContent="flex-end" sx={{ mt: 3 }}>
        <Button color="inherit" startIcon={<RestartAltRounded />} onClick={restart}>Start a new analysis</Button>
      </Stack>

      <EvidenceDrawer open={evidenceOpen} onClose={() => setEvidenceOpen(false)} evidenceIds={recommendation.evidence_ids} evidenceUnits={result.evidenceUnits} />
    </Container>
  );
}
