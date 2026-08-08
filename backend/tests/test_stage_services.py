from app.schemas.voc import InsightCategory
from app.services.evidence_service import normalize_sources, validate_evidence_references
from app.services.executive_recommendation_service import generate_executive_recommendation
from app.services.voc_service import analyze_voc


def test_voc_analysis_is_structured_and_grounded(synthetic_sources):
    units = normalize_sources(synthetic_sources)
    result = analyze_voc(units)
    categories = {insight.category for insight in result.insights}
    assert InsightCategory.PAIN_POINT in categories
    assert InsightCategory.UNMET_NEED in categories
    assert InsightCategory.OBJECTION in categories
    assert result.metadata.source_count == 5
    assert result.metadata.evidence_coverage > 0
    for insight in result.insights:
        validate_evidence_references(insight.evidence_ids, units)


def test_executive_recommendation_includes_decision_fields(synthetic_sources):
    units = normalize_sources(synthetic_sources)
    voc = analyze_voc(units)
    result = generate_executive_recommendation(voc, units)
    assert result.recommended_investment
    assert result.business_opportunity
    assert result.strategic_risks
    assert result.success_metrics
    assert result.next_actions
    validate_evidence_references(result.evidence_ids, units)
