import type { ReactNode } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';

import { WorkflowShell } from '../components/WorkflowShell';
import { ExecutiveRecommendationPage } from '../features/executive-recommendation/ExecutiveRecommendationPage';
import { ResearchInputPage } from '../features/research/ResearchInputPage';
import { VocInsightsPage } from '../features/voc/VocInsightsPage';
import { useWorkflow } from '../workflow/WorkflowContext';

function ResultRoute({ children }: { children: ReactNode }) {
  const { result } = useWorkflow();
  return result ? children : <Navigate to="/" replace />;
}

export default function App() {
  return (
    <Routes>
      <Route element={<WorkflowShell />}>
        <Route index element={<ResearchInputPage />} />
        <Route path="insights" element={<ResultRoute><VocInsightsPage /></ResultRoute>} />
        <Route path="recommendation" element={<ResultRoute><ExecutiveRecommendationPage /></ResultRoute>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
