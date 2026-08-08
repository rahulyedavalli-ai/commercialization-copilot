import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';

import { runPhaseOneAnalysis } from '../api/commercializationApi';
import { syntheticResearch } from '../data/syntheticResearch';
import type { SourceDocument, WorkflowResult } from '../types';

interface WorkflowContextValue {
  sources: SourceDocument[];
  setSources: (sources: SourceDocument[]) => void;
  result: WorkflowResult | null;
  loading: boolean;
  error: string | null;
  analyze: () => Promise<void>;
  reset: () => void;
}

const WorkflowContext = createContext<WorkflowContextValue | null>(null);

export function WorkflowProvider({ children }: { children: ReactNode }) {
  const [sources, setSources] = useState<SourceDocument[]>(syntheticResearch);
  const [result, setResult] = useState<WorkflowResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const analyze = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setResult(await runPhaseOneAnalysis(sources));
    } catch {
      setError('The analysis could not be completed. Confirm the local API is running and try again.');
      throw new Error('analysis_failed');
    } finally {
      setLoading(false);
    }
  }, [sources]);

  const reset = useCallback(() => {
    setSources(syntheticResearch);
    setResult(null);
    setError(null);
  }, []);

  const value = useMemo(
    () => ({ sources, setSources, result, loading, error, analyze, reset }),
    [sources, result, loading, error, analyze, reset],
  );

  return <WorkflowContext.Provider value={value}>{children}</WorkflowContext.Provider>;
}

export function useWorkflow() {
  const context = useContext(WorkflowContext);
  if (!context) throw new Error('useWorkflow must be used inside WorkflowProvider');
  return context;
}
