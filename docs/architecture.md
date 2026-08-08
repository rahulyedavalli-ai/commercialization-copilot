# Architecture

Commercialization Copilot is a stateless two-tier application.

```text
React workflow
  -> typed Axios client
  -> FastAPI stage endpoints
  -> evidence normalization and validation
  -> deterministic demo services or an optional structured LLM adapter
```

The browser owns the active workflow state. The API receives explicit inputs and returns complete typed outputs, so each stage can be tested independently and no hidden server session is required.

## Phase 1 endpoints

- `GET /api/v1/health`
- `POST /api/v1/sources/normalize`
- `POST /api/v1/voc/analyze`
- `POST /api/v1/executive-recommendation/generate`

## Design constraints

- Structured workflow, not conversational chat
- Pydantic validation at every API boundary
- Evidence IDs instead of generated quotations
- Dependency boundary for model providers
- Synthetic data only
- No persistence, authentication, uploads, or background jobs

