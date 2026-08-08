from pydantic import BaseModel, Field, model_validator

from app.schemas.evidence import EvidenceUnit


class SourceDocument(BaseModel):
    source_id: str = Field(min_length=1, max_length=80)
    title: str = Field(min_length=1, max_length=160)
    participant_label: str = Field(min_length=1, max_length=200)
    raw_text: str = Field(min_length=20, max_length=50_000)


class NormalizeSourcesRequest(BaseModel):
    sources: list[SourceDocument] = Field(min_length=1, max_length=20)

    @model_validator(mode="after")
    def unique_source_ids(self):
        ids = [source.source_id for source in self.sources]
        if len(ids) != len(set(ids)):
            raise ValueError("source_id values must be unique")
        return self


class NormalizeSourcesResponse(BaseModel):
    sources: list[SourceDocument]
    evidence_units: list[EvidenceUnit]
