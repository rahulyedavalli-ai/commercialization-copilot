from pydantic import BaseModel, Field


class EvidenceUnit(BaseModel):
    evidence_id: str = Field(min_length=1)
    source_id: str = Field(min_length=1)
    source_title: str = Field(min_length=1)
    participant_label: str = Field(min_length=1)
    sequence: int = Field(ge=1)
    text: str = Field(min_length=1)
