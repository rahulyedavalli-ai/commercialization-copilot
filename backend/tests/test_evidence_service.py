import pytest

from app.core.errors import EvidenceReferenceError
from app.services.evidence_service import normalize_sources, validate_evidence_references


def test_normalize_sources_creates_stable_evidence_ids(synthetic_sources):
    units = normalize_sources(synthetic_sources)
    assert len(units) == 20
    assert units[0].evidence_id == "interview-01-e01"
    assert units[-1].evidence_id == "interview-05-e04"
    assert len({unit.evidence_id for unit in units}) == len(units)


def test_unknown_evidence_reference_is_rejected(synthetic_sources):
    units = normalize_sources(synthetic_sources)
    with pytest.raises(EvidenceReferenceError, match="missing-evidence"):
        validate_evidence_references(["missing-evidence"], units)
