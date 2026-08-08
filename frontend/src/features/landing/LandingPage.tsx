import ArrowForwardRounded from '@mui/icons-material/ArrowForwardRounded';
import AutoAwesomeRounded from '@mui/icons-material/AutoAwesomeRounded';
import CheckCircleRounded from '@mui/icons-material/CheckCircleRounded';
import FactCheckRounded from '@mui/icons-material/FactCheckRounded';

import NorthEastRounded from '@mui/icons-material/NorthEastRounded';
import QueryStatsRounded from '@mui/icons-material/QueryStatsRounded';
import TrackChangesRounded from '@mui/icons-material/TrackChangesRounded';
import { Box, Button, Chip, Container, Divider, Grid, Paper, Stack, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const workflow = [
  { number: '01', title: 'Customer research', copy: 'Bring together interviews and launch context in one structured workspace.' },
  { number: '02', title: 'VOC insights', copy: 'Extract pains, needs, jobs, triggers, objections, and themes with source evidence.' },
  { number: '03', title: 'Commercialization', copy: 'Translate customer signals into opportunity, positioning, and launch choices.' },
  { number: '04', title: 'Executive recommendation', copy: 'Frame the investment, risks, success metrics, and next decision.' },
];

const roadmap = [
  { version: 'Current', label: 'Now', title: 'Evidence-grounded insight', items: ['Clarity', 'Traceability', 'Decision usefulness'] },
  { version: 'Next', label: 'Explore', title: 'Audience and opportunity', items: ['Prioritization', 'Evidence', 'Human review'] },
  { version: 'Later', label: 'Theme', title: 'Value and commercialization', items: ['Customer value', 'Alignment', 'Executive action'] },
];

const decisions = [
  { icon: <AutoAwesomeRounded />, title: 'No chatbot', copy: 'Commercial decisions need a visible process, not an open-ended conversation.' },
  { icon: <FactCheckRounded />, title: 'Evidence before eloquence', copy: 'Every material insight links back to source statements that a reviewer can inspect.' },
  { icon: <TrackChangesRounded />, title: 'Structured by design', copy: 'Typed stages make outputs consistent, comparable, and independently testable.' },
  { icon: <QueryStatsRounded />, title: 'Built for the decision', copy: 'The workflow ends with investment choices, risks, measures, and accountable next actions.' },
];

function ProductPreview() {
  return (
    <Paper elevation={0} sx={{ p: { xs: 1.5, md: 2 }, border: '1px solid', borderColor: 'divider', borderRadius: 4, bgcolor: '#f7f8fa', boxShadow: '0 30px 80px rgba(16,24,40,.12)' }}>
      <Box sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 3, overflow: 'hidden', bgcolor: 'white' }}>
        <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ px: 2.5, py: 1.5, borderBottom: '1px solid', borderColor: 'divider' }}>
          <Stack direction="row" spacing={1} alignItems="center">
            <Box sx={{ width: 26, height: 26, borderRadius: 1.5, bgcolor: '#111827', color: 'white', display: 'grid', placeItems: 'center' }}><AutoAwesomeRounded sx={{ fontSize: 15 }} /></Box>
            <Typography variant="body2" fontWeight={800}>CarePath Connect</Typography>
          </Stack>
          <Chip label="Decision brief · Draft" size="small" sx={{ bgcolor: '#eef7f4', color: '#176b5b' }} />
        </Stack>
        <Grid container>
          <Grid item xs={12} md={3} sx={{ p: 2.5, borderRight: { md: '1px solid' }, borderBottom: { xs: '1px solid', md: 0 }, borderColor: 'divider', bgcolor: '#fbfbfc' }}>
            <Typography variant="caption" color="text.secondary" fontWeight={800}>LAUNCH WORKSPACE</Typography>
            <Stack spacing={1.4} sx={{ mt: 2 }}>
              {['Customer research', 'VOC insights', 'Opportunity', 'Recommendation'].map((item, index) => (
                <Stack key={item} direction="row" spacing={1.1} alignItems="center">
                  <Box sx={{ width: 20, height: 20, borderRadius: '50%', bgcolor: index < 2 ? '#176b5b' : '#e8eaee', color: index < 2 ? 'white' : '#667085', display: 'grid', placeItems: 'center', fontSize: 10 }}>{index < 2 ? '✓' : index + 1}</Box>
                  <Typography variant="caption" fontWeight={index === 1 ? 800 : 600} color={index === 1 ? 'text.primary' : 'text.secondary'}>{item}</Typography>
                </Stack>
              ))}
            </Stack>
          </Grid>
          <Grid item xs={12} md={9} sx={{ p: { xs: 2.5, md: 3.5 } }}>
            <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" gap={2}>
              <Box>
                <Typography variant="caption" color="primary.main" fontWeight={850}>VOICE OF CUSTOMER</Typography>
                <Typography variant="h5" sx={{ mt: .5 }}>What the launch team needs to act on</Typography>
              </Box>
              <Stack direction="row" spacing={1}>
                <Chip label="5 interviews" size="small" variant="outlined" />
                <Chip label="High confidence" size="small" sx={{ bgcolor: '#eef7f4', color: '#176b5b' }} />
              </Stack>
            </Stack>
            <Grid container spacing={1.5} sx={{ mt: 1.5 }}>
              {[
                ['Pain point', 'Fragmented referral handoffs hide delays'],
                ['Unmet need', 'A repeatable evidence-to-decision path'],
                ['Buying trigger', 'Access modernization review'],
                ['Objection', 'Black-box claims will not earn trust'],
              ].map(([label, title]) => (
                <Grid item xs={12} sm={6} key={label}>
                  <Paper variant="outlined" sx={{ p: 2, height: '100%', borderRadius: 2.5 }}>
                    <Typography variant="caption" color="text.secondary" fontWeight={800}>{label.toUpperCase()}</Typography>
                    <Typography variant="body2" fontWeight={800} sx={{ mt: .7, lineHeight: 1.45 }}>{title}</Typography>
                    <Typography variant="caption" color="primary.main" sx={{ display: 'block', mt: 1.3 }}>3 linked evidence sources →</Typography>
                  </Paper>
                </Grid>
              ))}
            </Grid>
          </Grid>
        </Grid>
      </Box>
    </Paper>
  );
}

export function LandingPage() {
  const navigate = useNavigate();
  const startDemo = () => navigate('/workspace');

  return (
    <Box sx={{ bgcolor: '#ffffff', minHeight: '100vh' }}>
      <Box component="header" sx={{ position: 'sticky', top: 0, zIndex: 10, bgcolor: 'rgba(255,255,255,.9)', backdropFilter: 'blur(18px)', borderBottom: '1px solid', borderColor: 'rgba(16,24,40,.08)' }}>
        <Container maxWidth="lg" sx={{ py: 1.6 }}>
          <Stack direction="row" alignItems="center" justifyContent="space-between">
            <Stack direction="row" spacing={1.2} alignItems="center">
              <Box sx={{ width: 34, height: 34, borderRadius: 2, bgcolor: '#111827', color: 'white', display: 'grid', placeItems: 'center' }}><AutoAwesomeRounded fontSize="small" /></Box>
              <Typography fontWeight={850} letterSpacing="-.025em">Commercialization Copilot</Typography>
            </Stack>
            <Stack direction="row" spacing={3} alignItems="center">
              <Stack direction="row" spacing={3} sx={{ display: { xs: 'none', md: 'flex' } }}>
                {['Problem', 'Workflow', 'Roadmap'].map((item) => <Typography component="a" href={`#${item.toLowerCase()}`} key={item} variant="body2" color="text.secondary" sx={{ textDecoration: 'none', fontWeight: 650 }}>{item}</Typography>)}
              </Stack>
              <Button variant="contained" endIcon={<ArrowForwardRounded />} onClick={startDemo}>Try the demo</Button>
            </Stack>
          </Stack>
        </Container>
      </Box>

      <Container maxWidth="lg">
        <Box component="section" sx={{ pt: { xs: 9, md: 14 }, pb: { xs: 8, md: 11 }, textAlign: 'center' }}>
          <Chip label="Evidence-grounded AI decision support" sx={{ mb: 3, bgcolor: '#f2f4f7', color: '#344054' }} />
          <Typography variant="h1" sx={{ maxWidth: 980, mx: 'auto', fontSize: { xs: '3rem', md: '5.8rem' }, lineHeight: .98, letterSpacing: '-.065em' }}>
            From customer insight to commercial decisions.
          </Typography>
          <Typography sx={{ maxWidth: 720, mx: 'auto', mt: 3, fontSize: { xs: '1.08rem', md: '1.3rem' }, lineHeight: 1.65, color: 'text.secondary' }}>
            AI-powered decision support for commercialization teams—turning fragmented research into traceable VOC insights and executive-ready recommendations.
          </Typography>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} justifyContent="center" sx={{ mt: 4 }}>
            <Button variant="contained" size="large" endIcon={<ArrowForwardRounded />} onClick={startDemo}>Explore the launch demo</Button>
            <Button component="a" href="#workflow" size="large" color="inherit">See how it works</Button>
          </Stack>
          <Stack direction="row" spacing={2.5} justifyContent="center" flexWrap="wrap" useFlexGap sx={{ mt: 4 }}>
            {['Structured workflow', 'Source-linked evidence', 'Visible confidence', 'Human decision ownership'].map((item) => (
              <Stack direction="row" spacing={.7} alignItems="center" key={item}><CheckCircleRounded sx={{ color: '#176b5b', fontSize: 17 }} /><Typography variant="caption" color="text.secondary" fontWeight={700}>{item}</Typography></Stack>
            ))}
          </Stack>
        </Box>
        <ProductPreview />

        <Box id="problem" component="section" sx={{ py: { xs: 10, md: 16 } }}>
          <Grid container spacing={6} alignItems="flex-end" sx={{ mb: 5 }}>
            <Grid item xs={12} md={7}>
              <Typography variant="overline" color="primary.main" fontWeight={850}>THE COMMERCIALIZATION GAP</Typography>
              <Typography variant="h2" sx={{ mt: 1, fontSize: { xs: '2.5rem', md: '4rem' } }}>Research is abundant. Decisions are still hard.</Typography>
            </Grid>
            <Grid item xs={12} md={5}>
              <Typography color="text.secondary" sx={{ fontSize: '1.08rem', lineHeight: 1.75 }}>Customer evidence lives across notes, decks, documents, and individual judgment. Teams spend valuable time synthesizing inputs, then struggle to explain why a recommendation deserves investment.</Typography>
            </Grid>
          </Grid>
          <Grid container spacing={2}>
            {[
              ['01', 'Fragmented evidence', 'Signals are scattered across sources, making recurring needs and contradictions difficult to see.'],
              ['02', 'Slow synthesis', 'Teams rebuild the narrative for every review instead of following a repeatable decision process.'],
              ['03', 'Weak traceability', 'Polished recommendations lose credibility when leaders cannot inspect the evidence behind them.'],
            ].map(([number, title, copy]) => (
              <Grid item xs={12} md={4} key={number}><Paper variant="outlined" sx={{ p: 3.5, height: '100%', borderRadius: 3 }}><Typography color="primary.main" fontWeight={850}>{number}</Typography><Typography variant="h5" sx={{ mt: 3, mb: 1.2 }}>{title}</Typography><Typography color="text.secondary" sx={{ lineHeight: 1.7 }}>{copy}</Typography></Paper></Grid>
            ))}
          </Grid>
        </Box>

        <Box id="workflow" component="section" sx={{ py: { xs: 9, md: 13 }, borderTop: '1px solid', borderColor: 'divider' }}>
          <Typography variant="overline" color="primary.main" fontWeight={850}>HOW IT WORKS</Typography>
          <Typography variant="h2" sx={{ mt: 1, mb: 6, maxWidth: 760, fontSize: { xs: '2.5rem', md: '4rem' } }}>A structured path from evidence to action.</Typography>
          <Grid container spacing={0}>
            {workflow.map((step, index) => (
              <Grid item xs={12} md={3} key={step.number} sx={{ position: 'relative' }}>
                <Box sx={{ pr: { md: 3 }, pb: { xs: 4, md: 0 }, borderTop: '2px solid', borderColor: index === 0 ? 'primary.main' : 'divider', pt: 2.5 }}>
                  <Typography variant="caption" color="primary.main" fontWeight={850}>{step.number}</Typography>
                  <Typography variant="h6" fontWeight={800} sx={{ mt: 1.5, mb: 1 }}>{step.title}</Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.65 }}>{step.copy}</Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Box>

        <Box component="section" sx={{ py: { xs: 9, md: 13 }, bgcolor: '#101828', color: 'white', mx: { xs: -2, md: 0 }, px: { xs: 3, md: 7 }, borderRadius: { md: 5 } }}>
          <Grid container spacing={6} alignItems="center">
            <Grid item xs={12} md={6}>
              <Typography variant="overline" sx={{ color: '#6ce9d5', fontWeight: 850 }}>BUSINESS VALUE</Typography>
              <Typography variant="h2" sx={{ mt: 1, fontSize: { xs: '2.5rem', md: '3.8rem' } }}>Make the recommendation easier to trust.</Typography>
            </Grid>
            <Grid item xs={12} md={6}>
              <Stack spacing={2.5}>
                {['Compress the path from research synthesis to a decision-ready narrative.', 'Create a consistent commercialization process across teams and reviews.', 'Expose assumptions, evidence gaps, and strategic risk before investment.', 'Give executives a clear recommendation with measurable next actions.'].map((item) => (
                  <Stack direction="row" spacing={1.5} key={item}><CheckCircleRounded sx={{ color: '#6ce9d5', mt: .2 }} /><Typography sx={{ color: 'rgba(255,255,255,.78)', lineHeight: 1.65 }}>{item}</Typography></Stack>
                ))}
              </Stack>
            </Grid>
          </Grid>
        </Box>

        <Box component="section" sx={{ py: { xs: 10, md: 16 } }}>
          <Grid container spacing={8}>
            <Grid item xs={12} md={5}>
              <Typography variant="overline" color="primary.main" fontWeight={850}>WHY I BUILT THIS</Typography>
              <Typography variant="h2" sx={{ mt: 1, fontSize: { xs: '2.5rem', md: '3.8rem' } }}>AI should strengthen judgment—not hide it.</Typography>
            </Grid>
            <Grid item xs={12} md={7}>
              <Typography sx={{ fontSize: { xs: '1.25rem', md: '1.55rem' }, lineHeight: 1.65, letterSpacing: '-.02em' }}>
                Throughout my career, I repeatedly encountered the challenge of turning fragmented customer research into commercialization decisions. Commercialization Copilot is my exploration of how AI can accelerate that process while preserving evidence and human judgment.
              </Typography>
              <Typography color="text.secondary" sx={{ mt: 3, lineHeight: 1.75 }}>The product is intentionally opinionated: it replaces the blank chat box with a visible workflow, makes missing information part of the output, and treats an executive decision—not generated content—as the finish line.</Typography>
            </Grid>
          </Grid>
        </Box>

        <Box component="section" sx={{ py: { xs: 9, md: 13 }, borderTop: '1px solid', borderColor: 'divider' }}>
          <Typography variant="overline" color="primary.main" fontWeight={850}>PRODUCT DECISIONS</Typography>
          <Typography variant="h2" sx={{ mt: 1, mb: 6, fontSize: { xs: '2.5rem', md: '4rem' } }}>Designed around how decisions get made.</Typography>
          <Grid container spacing={2}>
            {decisions.map((decision) => (
              <Grid item xs={12} sm={6} key={decision.title}><Paper variant="outlined" sx={{ p: 3.5, height: '100%', borderRadius: 3 }}><Box sx={{ color: 'primary.main', mb: 3 }}>{decision.icon}</Box><Typography variant="h5" sx={{ mb: 1 }}>{decision.title}</Typography><Typography color="text.secondary" sx={{ lineHeight: 1.7 }}>{decision.copy}</Typography></Paper></Grid>
            ))}
          </Grid>
        </Box>

        <Box id="roadmap" component="section" sx={{ py: { xs: 9, md: 13 }, borderTop: '1px solid', borderColor: 'divider' }}>
          <Stack direction={{ xs: 'column', md: 'row' }} justifyContent="space-between" gap={3} sx={{ mb: 6 }}>
            <Box><Typography variant="overline" color="primary.main" fontWeight={850}>PRODUCT ROADMAP</Typography><Typography variant="h2" sx={{ mt: 1, fontSize: { xs: '2.5rem', md: '4rem' } }}>Build the decision system in layers.</Typography></Box>
            <Typography color="text.secondary" sx={{ maxWidth: 420, alignSelf: { md: 'flex-end' }, lineHeight: 1.7 }}>Start with evidence and executive recommendations. Add strategic depth only after the core workflow proves useful.</Typography>
          </Stack>
          <Grid container spacing={2}>
            {roadmap.map((release, index) => (
              <Grid item xs={12} sm={6} md={4} key={release.version}><Paper variant="outlined" sx={{ p: 3, height: '100%', borderRadius: 3, borderColor: index === 0 ? 'primary.main' : 'divider' }}><Stack direction="row" justifyContent="space-between"><Typography fontWeight={850}>{release.version}</Typography><Chip label={release.label} size="small" sx={{ bgcolor: index === 0 ? '#eef7f4' : '#f2f4f7', color: index === 0 ? '#176b5b' : '#667085' }} /></Stack><Typography variant="h6" fontWeight={800} sx={{ mt: 3, mb: 2 }}>{release.title}</Typography>{release.items.map((item) => <Typography key={item} variant="body2" color="text.secondary" sx={{ mt: 1 }}>— {item}</Typography>)}</Paper></Grid>
            ))}
          </Grid>
        </Box>

        <Paper component="section" elevation={0} sx={{ my: { xs: 8, md: 12 }, p: { xs: 4, md: 7 }, bgcolor: '#f3f5f7', borderRadius: 5, textAlign: 'center' }}>
          <Typography variant="h2" sx={{ fontSize: { xs: '2.5rem', md: '4rem' } }}>See the evidence become a decision.</Typography>
          <Typography color="text.secondary" sx={{ mt: 2, mb: 4, fontSize: '1.1rem' }}>Explore a fictional healthcare software launch built from five synthetic stakeholder interviews.</Typography>
          <Button variant="contained" size="large" endIcon={<NorthEastRounded />} onClick={startDemo}>Open the interactive demo</Button>
        </Paper>
      </Container>

      <Divider />
      <Container component="footer" maxWidth="lg" sx={{ py: 5 }}>
        <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" gap={2}>
          <Typography fontWeight={800}>Commercialization Copilot</Typography>
          <Typography variant="body2" color="text.secondary">Independent personal prototype · Synthetic data only · Human judgment required</Typography>
        </Stack>
      </Container>
    </Box>
  );
}
