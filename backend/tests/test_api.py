from fastapi.testclient import TestClient

from app.main import app


def test_phase_one_api_flow(synthetic_sources):
    with TestClient(app) as client:
        health = client.get("/api/v1/health")
        assert health.status_code == 200
        assert health.json()["demo_mode"] is True

        source_payload = {"sources": [source.model_dump() for source in synthetic_sources]}
        normalized = client.post("/api/v1/sources/normalize", json=source_payload)
        assert normalized.status_code == 200

        normalized_body = normalized.json()
        voc_response = client.post(
            "/api/v1/voc/analyze",
            json={
                "sources": normalized_body["sources"],
                "evidence_units": normalized_body["evidence_units"],
            },
        )
        assert voc_response.status_code == 200

        executive = client.post(
            "/api/v1/executive-recommendation/generate",
            json={
                "sources": normalized_body["sources"],
                "evidence_units": normalized_body["evidence_units"],
                "voc": voc_response.json(),
            },
        )
        assert executive.status_code == 200
        assert executive.json()["headline"] == "Fund a focused evidence-to-decision pilot"


def test_cors_preflight_allows_configured_frontend_origin():
    with TestClient(app) as client:
        response = client.options(
            "/api/v1/voc/analyze",
            headers={
                "Origin": "http://localhost:5173",
                "Access-Control-Request-Method": "POST",
                "Access-Control-Request-Headers": "content-type",
            },
        )

    assert response.status_code == 200
    assert response.headers["access-control-allow-origin"] == "http://localhost:5173"
