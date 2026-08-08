import { apiClient } from './client';
import type {
  EvidenceUnit,
  ExecutiveRecommendation,
  SourceDocument,
  VocAnalysis,
  WorkflowResult,
} from '../types';

interface NormalizeResponse {
  sources: SourceDocument[];
  evidence_units: EvidenceUnit[];
}

export async function runPhaseOneAnalysis(
  sources: SourceDocument[],
): Promise<WorkflowResult> {
  const normalized = await apiClient.post<NormalizeResponse>('/sources/normalize', {
    sources,
  });
  const normalizedData = normalized.data;

  const voc = await apiClient.post<VocAnalysis>('/voc/analyze', {
    sources: normalizedData.sources,
    evidence_units: normalizedData.evidence_units,
  });

  const executive = await apiClient.post<ExecutiveRecommendation>(
    '/executive-recommendation/generate',
    {
      sources: normalizedData.sources,
      evidence_units: normalizedData.evidence_units,
      voc: voc.data,
    },
  );

  return {
    sources: normalizedData.sources,
    evidenceUnits: normalizedData.evidence_units,
    voc: voc.data,
    executiveRecommendation: executive.data,
  };
}
