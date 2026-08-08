import ArrowForwardRounded from '@mui/icons-material/ArrowForwardRounded';
import FormatQuoteRounded from '@mui/icons-material/FormatQuoteRounded';
import InsightsRounded from '@mui/icons-material/InsightsRounded';
import { Box, Button, Container, Grid, LinearProgress, Paper, Stack, Typography } from '@mui/material';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { ConfidenceIndicator } from '../../components/ConfidenceIndicator';
import { EvidenceDrawer } from '../../components/EvidenceDrawer';
import { MissingInformation } from '../../components/MissingInformation';
import type { InsightCategory } from '../../types';
import { useWorkflow } from '../../workflow/WorkflowContext';

const categoryLabels: Record<InsightCategory, string> = {
  pain_point: 'Pain point',
  unmet_need: 'Unmet need',
  job_to_be_done: 'Job to be done',
  buying_trigger: 'Buying trigger',
  objection: 'Objection',
  recurring_theme: 'Recurring theme',
};

export function VocInsightsPage() {
  const navigate = useNavigate();
  const { result } = useWorkflow();
  const [selectedEvidence, setSelectedEvidence] = useState<string[]>([]);

  if (!result) return null;

  const { voc, evidenceUnits } = result;
  const coverage = Math.round(voc.metadata.evidence_coverage * 100);

  return (
    <Container maxWidth="xl" sx={{ py: { xs: 5, md: 7 } }}>
      <Stack direction={{ xs: 'column', md: 'row' }} justifyContent="space-between" gap={3} sx={{ mb: 4 }}>
        <Box sx={{ maxWidth: 780 }}>
          <Typography variant="overline" color="secondary.main" fontWeight={850} letterSpacing=".12em">VOC insights</Typography>
          <Typography variant="h2" sx={{ fontSize: { xs: '2.3rem', md: '3.7rem' }, mt: 1, mb: 1.5 }}>What customers are telling us.</Typography>
          <Typography color="text.secondary" sx={{ fontSize: '1.08rem', lineHeight: 1.65 }}>
            Structured themes are grounded in the fictional interview evidence below. Open any source trace to inspect the statements behind an insight.
          </Typography>
        </Box>
        <Button variant="contained" size="large" endIcon={<ArrowForwardRounded />} onClick={() => navigate('/recommendation')} sx={{ alignSelf: { md: 'flex-end' } }}>
          View executive recommendation
        </Button>
      </Stack>

      <Grid container spacing={2.5} sx={{ mb: 3.5 }}>
        <Grid item xs={12} md={4}>
          <Paper variant="outlined" sx={{ p: 2.5, height: '100%' }}>
            <Typography variant="caption" color="text.secondary">EVIDENCE COVERAGE</Typography>
            <Typography variant="h3" sx={{ my: 1 }}>{coverage}%</Typography>
            <LinearProgress variant="determinate" value={coverage} sx={{ height: 7, borderRadius: 4 }} />
          </Paper>
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <Paper variant="outlined" sx={{ p: 2.5, height: '100%' }}>
            <Typography variant="caption" color="text.secondary">RESEARCH BASE</Typography>
            <Typography variant="h3" sx={{ my: 1 }}>{voc.metadata.source_count}</Typography>
            <Typography color="text.secondary">fictional customer interviews</Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <Paper variant="outlined" sx={{ p: 2.5, height: '100%' }}>
            <Typography variant="caption" color="text.secondary">OVERALL SIGNAL</Typography>
            <Box sx={{ mt: 1.5 }}><ConfidenceIndicator level={voc.metadata.confidence} /></Box>
            <Typography color="text.secondary" sx={{ mt: 1.4 }}>Directional indicator for this synthetic demo</Typography>
          </Paper>
        </Grid>
      </Grid>

      <Grid container spacing={2.5}>
        {voc.insights.map((insight) => (
          <Grid item xs={12} md={6} key={insight.insight_id}>
            <Paper variant="outlined" sx={{ p: 3, height: '100%', borderColor: 'rgba(24,40,36,.14)', boxShadow: '0 14px 34px rgba(24,40,36,.045)' }}>
              <Stack direction="row" justifyContent="space-between" alignItems="flex-start" gap={2}>
                <Box sx={{ width: 42, height: 42, borderRadius: 2.5, bgcolor: 'primary.light', color: 'primary.dark', display: 'grid', placeItems: 'center' }}>
                  <InsightsRounded />
                </Box>
                <ConfidenceIndicator level={insight.confidence} compact />
              </Stack>
              <Typography variant="overline" color="secondary.main" fontWeight={850} sx={{ display: 'block', mt: 2.5 }}>{categoryLabels[insight.category]}</Typography>
              <Typography variant="h5" sx={{ mt: .5, mb: 1.2 }}>{insight.title}</Typography>
              <Typography color="text.secondary" sx={{ lineHeight: 1.65 }}>{insight.description}</Typography>
              <Button startIcon={<FormatQuoteRounded />} onClick={() => setSelectedEvidence(insight.evidence_ids)} sx={{ mt: 2.3, px: 0 }}>
                Trace {insight.evidence_ids.length} evidence {insight.evidence_ids.length === 1 ? 'source' : 'sources'}
              </Button>
            </Paper>
          </Grid>
        ))}
      </Grid>

      <Box sx={{ mt: 3.5 }}><MissingInformation items={voc.metadata.missing_information} /></Box>
      <EvidenceDrawer open={selectedEvidence.length > 0} onClose={() => setSelectedEvidence([])} evidenceIds={selectedEvidence} evidenceUnits={evidenceUnits} />
    </Container>
  );
}
