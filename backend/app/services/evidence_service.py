import re

from app.core.errors import EvidenceReferenceError
from app.schemas.evidence import EvidenceUnit
from app.schemas.sources import SourceDocument

_SENTENCE_BOUNDARY = re.compile(r"(?<=[.!?])\s+")


def normalize_sources(sources: list[SourceDocument]) -> list[EvidenceUnit]:
    units: list[EvidenceUnit] = []
    for source in sources:
        sentences = [
            sentence.strip() for sentence in _SENTENCE_BOUNDARY.split(source.raw_text.strip()) if sentence.strip()
        ]
        for index, text in enumerate(sentences, start=1):
            units.append(
                EvidenceUnit(
                    evidence_id=f"{source.source_id}-e{index:02d}",
                    source_id=source.source_id,
                    source_title=source.title,
                    participant_label=source.participant_label,
                    sequence=index,
                    text=text,
                )
            )
    return units


def validate_evidence_references(evidence_ids: list[str], evidence_units: list[EvidenceUnit]) -> None:
    available = {unit.evidence_id for unit in evidence_units}
    unknown = sorted(set(evidence_ids) - available)
    if unknown:
        raise EvidenceReferenceError(f"Unknown evidence references: {', '.join(unknown)}")


def calculate_evidence_coverage(evidence_ids: list[str], evidence_units: list[EvidenceUnit]) -> float:
    if not evidence_units:
        return 0.0
    return round(len(set(evidence_ids)) / len(evidence_units), 2)
