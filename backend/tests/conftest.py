import json
from pathlib import Path

import pytest

from app.schemas.sources import SourceDocument


@pytest.fixture
def synthetic_sources() -> list[SourceDocument]:
    path = Path(__file__).resolve().parents[2] / "sample_data" / "synthetic_customer_interviews.json"
    return [SourceDocument.model_validate(item) for item in json.loads(path.read_text(encoding="utf-8"))]
