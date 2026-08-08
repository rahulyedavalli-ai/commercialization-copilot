"""Public synthetic-demo recommendation.

This representative output keeps the portfolio MVP usable without publishing
private production prompts, scoring, evaluation, or decision-framework logic.
"""

from app.schemas.common import AnalysisMetadata, ConfidenceLevel
from app.schemas.evidence import EvidenceUnit
from app.schemas.executive_recommendation import ExecutiveRecommendation
from app.schemas.voc import VocAnalysis
from app.services.evidence_service import calculate_evidence_coverage, validate_evidence_references


def generate_executive_recommendation(voc: VocAnalysis, evidence_units: list[EvidenceUnit]) -> ExecutiveRecommendation:
    """Build the published recommendation fixture from validated demo evidence."""

    evidence_ids = list(dict.fromkeys(evidence_id for insight in voc.insights for evidence_id in insight.evidence_ids))
    validate_evidence_references(evidence_ids, evidence_units)
    return ExecutiveRecommendation(
        headline="Fund a focused evidence-to-decision pilot",
        recommendation="Validate Commercialization Copilot with one upcoming portfolio review. Use a narrow workflow that converts customer evidence into a decision-ready recommendation while keeping final judgment with the accountable team.",
        recommended_investment="Approve a six-to-eight-week prototype pilot with one commercialization team. Defer enterprise integrations and persistent storage until the pilot demonstrates measurable decision value.",
        business_opportunity="Reduce research-synthesis cycle time while improving the consistency, traceability, and defensibility of commercialization decisions.",
        strategic_risks=[
            "Teams may generalize from an evidence base that is too narrow.",
            "Weak source material could produce polished but poorly supported conclusions.",
            "Adoption will stall if evidence review adds friction to the existing process.",
        ],
        success_metrics=[
            "At least 50% reduction in time from research collection to executive recommendation.",
            "Every material recommendation linked to validated evidence IDs.",
            "At least 80% stakeholder rating for clarity and decision usefulness.",
            "Zero unsupported evidence references in pilot outputs.",
        ],
        next_actions=[
            "Select one non-confidential portfolio decision for the pilot.",
            "Capture the current synthesis-time and review-quality baseline.",
            "Add finance and customer-facing perspectives to close evidence gaps.",
            "Review the recommendation with the accountable commercialization leader.",
        ],
        evidence_ids=evidence_ids,
        metadata=AnalysisMetadata(
            evidence_coverage=calculate_evidence_coverage(evidence_ids, evidence_units),
            source_count=voc.metadata.source_count,
            confidence=ConfidenceLevel.MEDIUM,
            missing_information=voc.metadata.missing_information,
            assumptions=[
                "Initial users are commercialization professionals.",
                "The pilot uses synthetic or explicitly approved non-confidential inputs.",
                "Human owners retain final investment authority.",
            ],
        ),
    )
