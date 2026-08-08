"""Public synthetic-demo analysis.

The production prompt, evaluation, and scoring approach is intentionally not
included in this portfolio repository. This module maps the published demo
scenario to representative structured output so the product workflow remains
fully explorable without exposing private decision logic.
"""

from app.schemas.common import AnalysisMetadata, ConfidenceLevel
from app.schemas.evidence import EvidenceUnit
from app.schemas.voc import InsightCategory, VocAnalysis, VocInsight
from app.services.evidence_service import calculate_evidence_coverage, validate_evidence_references

_DEMO_INSIGHTS = [
    (
        InsightCategory.PAIN_POINT,
        "Research synthesis delays decisions",
        "Teams spend substantial time consolidating fragmented research before they can make an investment recommendation.",
        ("interview-01-e01", "interview-02-e01"),
    ),
    (
        InsightCategory.UNMET_NEED,
        "A repeatable evidence-to-decision workflow",
        "Users need a consistent path from customer evidence to priorities and an executive-ready decision.",
        ("interview-01-e03", "interview-02-e02", "interview-05-e02"),
    ),
    (
        InsightCategory.JOB_TO_BE_DONE,
        "Defend which opportunity deserves investment",
        "The core job is to turn research into a defensible recommendation during a high-stakes review.",
        ("interview-03-e02", "interview-04-e03"),
    ),
    (
        InsightCategory.BUYING_TRIGGER,
        "Portfolio and launch reviews create urgency",
        "Upcoming leadership reviews trigger demand for faster commercialization synthesis.",
        ("interview-02-e03", "interview-03-e03"),
    ),
    (
        InsightCategory.OBJECTION,
        "Black-box recommendations will not be trusted",
        "Adoption depends on traceable evidence, visible assumptions, and explicit information gaps.",
        ("interview-01-e04", "interview-02-e04", "interview-05-e01"),
    ),
    (
        InsightCategory.RECURRING_THEME,
        "Decision quality matters more than content volume",
        "Participants consistently value defensible judgment over another tool for collecting or generating content.",
        ("interview-04-e01", "interview-05-e03"),
    ),
]


def analyze_voc(evidence_units: list[EvidenceUnit]) -> VocAnalysis:
    """Return representative output for the published synthetic demo only."""

    available = {unit.evidence_id for unit in evidence_units}
    insights = [
        VocInsight(
            insight_id=f"voc-{index:02d}",
            category=category,
            title=title,
            description=description,
            evidence_ids=[evidence_id for evidence_id in evidence_ids if evidence_id in available],
            confidence=ConfidenceLevel.MEDIUM,
        )
        for index, (category, title, description, evidence_ids) in enumerate(_DEMO_INSIGHTS, start=1)
    ]
    insights = [insight for insight in insights if insight.evidence_ids]
    referenced = [evidence_id for insight in insights for evidence_id in insight.evidence_ids]
    validate_evidence_references(referenced, evidence_units)
    return VocAnalysis(
        insights=insights,
        metadata=AnalysisMetadata(
            evidence_coverage=calculate_evidence_coverage(referenced, evidence_units),
            source_count=len({unit.source_id for unit in evidence_units}),
            confidence=ConfidenceLevel.MEDIUM,
            missing_information=[
                "No quantified baseline for current synthesis time or cost.",
                "Willingness to pay and implementation constraints are untested.",
                "Additional perspectives from finance and customer-facing teams are needed.",
            ],
            assumptions=[
                "Interview participants represent likely workflow users.",
                "The observed research-synthesis problem recurs across major reviews.",
            ],
        ),
    )
