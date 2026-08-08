export type ConfidenceLevel = 'high' | 'medium' | 'low';

export interface SourceDocument {
  source_id: string;
  title: string;
  participant_label: string;
  raw_text: string;
}

export interface EvidenceUnit {
  evidence_id: string;
  source_id: string;
  source_title: string;
  participant_label: string;
  sequence: number;
  text: string;
}

export interface AnalysisMetadata {
  evidence_coverage: number;
  source_count: number;
  confidence: ConfidenceLevel;
  missing_information: string[];
  assumptions: string[];
}

export type InsightCategory =
  | 'pain_point'
  | 'unmet_need'
  | 'job_to_be_done'
  | 'buying_trigger'
  | 'objection'
  | 'recurring_theme';

export interface VocInsight {
  insight_id: string;
  category: InsightCategory;
  title: string;
  description: string;
  evidence_ids: string[];
  confidence: ConfidenceLevel;
}

export interface VocAnalysis {
  insights: VocInsight[];
  metadata: AnalysisMetadata;
}

export interface ExecutiveRecommendation {
  headline: string;
  recommendation: string;
  recommended_investment: string;
  business_opportunity: string;
  strategic_risks: string[];
  success_metrics: string[];
  next_actions: string[];
  evidence_ids: string[];
  metadata: AnalysisMetadata;
}

export interface WorkflowResult {
  sources: SourceDocument[];
  evidenceUnits: EvidenceUnit[];
  voc: VocAnalysis;
  executiveRecommendation: ExecutiveRecommendation;
}
