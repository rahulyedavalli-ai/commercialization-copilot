# Commercialization Copilot

## From Customer Insight to Commercial Decisions

Commercialization Copilot is an AI-powered decision-support product that transforms fragmented customer research into evidence-grounded voice-of-customer insights and executive-ready commercialization recommendations.

It is designed for teams that need to answer a consequential question: **What should we do, why should we do it, and what customer evidence supports the decision?**

> **Public demo disclaimer:** This repository is an independent personal product prototype built using synthetic data for portfolio and demonstration purposes. It is not affiliated with, sponsored by, or endorsed by any employer or other organization.

## The problem

Commercialization teams rarely suffer from a lack of information. They struggle with turning scattered information into a decision.

Customer interviews, market observations, launch assumptions, and stakeholder perspectives often live across notes, documents, and presentations. Teams manually synthesize those inputs under deadline pressure, creating three recurring problems:

- Important customer signals are difficult to compare across sources.
- Recommendations can become disconnected from the evidence behind them.
- Executives receive polished narratives without clear assumptions, risks, or information gaps.

## The current workflow

```mermaid
flowchart LR
    A[Fragmented research] --> B[Manual synthesis]
    B --> C[Slides and competing interpretations]
    C --> D[Leadership review]
    D --> E[Rework and unresolved questions]
```

This process is slow, inconsistent, and difficult to audit. The highest-value work—judgment, prioritization, and decision-making—is often crowded out by the mechanics of organizing information.

## Why AI

AI can rapidly structure large amounts of qualitative information, identify recurring patterns, and translate findings into a consistent decision format. But speed alone is not enough.

Commercialization Copilot uses AI as a **decision-support layer**, not an autonomous decision-maker. The product is built around five safeguards:

1. Structured outputs instead of open-ended chat.
2. Source-linked evidence for every material insight.
3. Confidence indicators that reflect evidence strength.
4. Visible assumptions and missing information.
5. Human ownership of final commercial decisions.

## How it works

```mermaid
flowchart LR
    A[Customer Research] --> B[VOC Insights]
    B --> C[Executive Recommendation]
```

The current v0.1 prototype focuses on the first complete decision-support slice:

- **Customer Research** — review five synthetic stakeholder interviews from a fictional healthcare software launch.
- **VOC Insights** — identify pain points, unmet needs, jobs to be done, buying triggers, objections, and recurring themes.
- **Evidence Review** — inspect the exact source statements supporting each insight.
- **Executive Recommendation** — frame the investment, business opportunity, strategic risks, success metrics, and next actions.

The release candidate deliberately limits the experience to this complete, evidence-grounded decision path.

## Business value

Commercialization Copilot is intended to help teams:

- Reduce time spent manually synthesizing qualitative research.
- Create a repeatable path from customer evidence to a commercial decision.
- Improve the clarity and defensibility of executive recommendations.
- Surface evidence gaps before teams make larger investments.
- Preserve human judgment while using AI to accelerate analysis.

## Demo narrative

**CarePath Connect is a fictional healthcare product scenario created solely for demonstration purposes.**

The interactive demo follows the concept as its team prepares for a launch decision.

Five synthetic interviews represent different decision perspectives:

- Director of Commercial Strategy
- Hospital Operations Director
- Patient Access Manager
- Finance Business Partner
- Clinical Program Lead

The research describes fragmented referral coordination, launch uncertainty, implementation concerns, and the need for traceable evidence. No real people, organizations, customers, or confidential information are used.

## Product walkthrough

### Customer Research

![Customer Research workspace with five fictional stakeholder interviews](docs/screenshots/customer-research.png)

### VOC Insights

![Evidence-grounded VOC insights with coverage and confidence indicators](docs/screenshots/voc-insights.png)

### Evidence drawer

![Source-trace drawer connecting an insight to fictional interview evidence](docs/screenshots/evidence-drawer.png)

### Executive Recommendation

![Executive recommendation with investment, risks, metrics, and next actions](docs/screenshots/executive-recommendation.png)

## Product architecture

The product is organized around a simple decision model rather than a chat interface:

```mermaid
flowchart TD
    A[Research inputs] --> B[Evidence map]
    B --> C[Structured VOC analysis]
    C --> D[Confidence and information gaps]
    D --> E[Executive decision brief]
    E --> F[Human review and action]
```

Each stage has a defined purpose, explicit outputs, and traceability back to source evidence. Technical implementation details are intentionally documented separately from the product vision.

## Product roadmap

| Horizon | Product theme | Validation focus |
|---|---|---|
| **Current** | Evidence-grounded insight | Clarity, traceability, and decision usefulness |
| **Next** | Audience and opportunity | Higher-quality prioritization decisions |
| **Later** | Value and commercialization | Stronger cross-functional decision alignment |

The public roadmap is intentionally thematic. Detailed requirements and sequencing remain private until validated.

## Why I built this

Throughout my career, I repeatedly encountered the challenge of turning fragmented customer research into commercialization decisions. Commercialization Copilot is my exploration of how AI can accelerate that process while preserving evidence and human judgment.

The goal is not to automate accountable leaders. It is to give them a clearer, faster, and more defensible way to move from customer understanding to action.

## Contributions / Roles

**Product Lead: Rahul Yedavalli**

Owns product concept, problem definition, user workflows, product requirements, AI use-case design, prioritization, acceptance testing, and product direction.

**Engineering Partner: Sruthi Pisipati**

Develops the engineering implementation collaboratively, including frontend, backend, API, testing, and technical architecture.

## Key product decisions

- **No chatbot:** commercial decisions benefit from a visible workflow and defined outputs.
- **Evidence before eloquence:** recommendations must remain traceable to customer input.
- **Structured stages:** modular stages create clarity, consistency, and testability.
- **Missing information is an output:** uncertainty should be exposed rather than hidden.
- **The decision is the finish line:** the product ends with investment choices, risks, measures, and next actions.

## Product documentation

- [Product vision](docs/product-vision.md)
- [Product requirements](docs/product-requirements.md)
- [User workflows](docs/user-workflows.md)
- [Roadmap](docs/roadmap.md)
- [Product decisions](docs/product-decisions.md)
- [AI principles](docs/ai-principles.md)

## Run the public demo locally

Prerequisites: Node.js 20+ and Python 3.11+.

```bash
cd backend
python -m venv .venv
.venv/Scripts/pip install -e ".[test]"
.venv/Scripts/uvicorn app.main:app --reload
```

In a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open `http://127.0.0.1:5173`. The default experience uses the fictional CarePath Connect scenario and requires no cloud credentials.

## Current status

Commercialization Copilot v0.1 is a stateless portfolio prototype. It uses synthetic data and includes no authentication, persistence, document uploads, or production deployment infrastructure. Those capabilities are intentionally deferred until the core product workflow has been validated.
