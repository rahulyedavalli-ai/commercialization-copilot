# Evidence traceability

Source documents are divided into immutable evidence units before analysis. Each unit records its source, sequence, and original text.

Analytical outputs may reference only existing `evidence_id` values. The evidence service validates references before the response leaves the API. The frontend uses those IDs to retrieve and display source text.

This design provides three safeguards:

1. Recommendations cannot silently cite a nonexistent source.
2. Displayed quotations come from source data, not generated prose.
3. Evidence coverage can be calculated independently of model confidence.

Confidence is a decision-support indicator, not a probability of truth. Production scoring and evaluation methods are intentionally outside this public repository.

