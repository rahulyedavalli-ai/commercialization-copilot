# User Workflows

## Workflow philosophy

Commercialization Copilot replaces an open-ended chat experience with a visible sequence of decisions. Each stage answers a specific product question, produces defined outputs, and preserves its relationship to source evidence.

## Entry experience

### User goal

Understand the product before entering the analysis workspace.

### Flow

1. The user opens the product landing page.
2. The page explains the commercialization problem, the evidence-to-decision workflow, expected business value, roadmap, and product rationale.
3. The user selects **Try the demo**.
4. The product opens a prepared fictional launch workspace.

### Expected outcome

The user understands that the product is a decision-support workflow—not a chatbot or autonomous decision-maker.

## Primary v0.1 workflow

```mermaid
flowchart TD
    A[Open fictional launch demo] --> B[Review five stakeholder interviews]
    B --> C[Run customer research analysis]
    C --> D[Review structured VOC insights]
    D --> E{Inspect evidence}
    E -->|More context needed| D
    E -->|Evidence understood| F[Review executive recommendation]
    F --> G[Assess investment, risks, metrics, and next actions]
    G --> H[Human decision]
```

## Stage 1: Customer Research

### User goal

Confirm that the source material represents the research the user wants to analyze.

### Demo context

CarePath Connect is a fictional healthcare product scenario created solely for demonstration purposes.

The workspace contains five synthetic stakeholder interviews representing its launch decision:

- Director of Commercial Strategy
- Hospital Operations Director
- Patient Access Manager
- Finance Business Partner
- Clinical Program Lead

### User actions

- Read each interview
- Edit the fictional notes to explore a different emphasis
- Restore the original sample
- Start the analysis

### Product feedback

- Shows the number and type of sources
- Explains that the session is temporary
- Prevents analysis when a source lacks meaningful content
- Communicates progress while the evidence map is created

### Output

A normalized evidence map containing stable references to source statements.

## Stage 2: VOC Insights

### User goal

Understand the strongest customer and stakeholder signals across the research.

### Product output

The user receives categorized findings for:

- Pain points
- Unmet needs
- Jobs to be done
- Buying triggers
- Objections
- Recurring themes

Each finding includes a title, explanation, confidence level, and supporting evidence references.

### User actions

- Compare findings across categories
- Review overall confidence and evidence coverage
- Read missing-information indicators
- Open the evidence trace for any finding
- Continue to the executive recommendation

### Decision supported

**Do the available customer signals justify moving forward, and where is the evidence still weak?**

## Evidence-review workflow

```mermaid
flowchart LR
    A[Insight or recommendation] --> B[Evidence IDs]
    B --> C[Exact source statements]
    C --> D[Source and participant context]
    D --> E[Reviewer judgment]
```

The evidence view is intentionally contextual. A user can inspect support without leaving the analysis or losing the strategic narrative.

## Stage 3: Executive Recommendation

### User goal

Translate the customer evidence into a bounded, decision-ready recommendation.

### Product output

- Recommendation headline
- Recommended action
- Recommended investment
- Business opportunity
- Strategic risks
- Success metrics
- Next actions
- Evidence trace
- Assumptions and missing information

### User actions

- Review the recommended decision
- Inspect the evidence behind the recommendation
- Compare upside, risks, and evidence gaps
- Identify the next accountable actions
- Restart the demo if desired

### Decision supported

**What should the team do next, how should success be measured, and what must be learned before a larger commitment?**

## Error and recovery workflow

If analysis cannot be completed, the product:

1. Keeps the user’s current source material visible.
2. Explains that the analysis did not complete.
3. Provides a clear retry path.
4. Avoids presenting partial output as a completed recommendation.

## Future direction

Later releases may extend the evidence-to-decision experience into audience prioritization, customer value, and commercialization planning. Detailed future workflows remain private until validated.