# ADR 0001: Repository Principles

- Status: Accepted
- Date: 2026-03-19

## Context

Dispatchlane is intended to be a flagship public backend project.
The repository itself needs to demonstrate engineering maturity, not just contain code.

That means the project should be built in a way that makes the decision trail, scope control, and delivery discipline visible.

## Decision

Dispatchlane will follow these repository principles from the start:

1. Build in public with small, reviewable changes.
2. Prefer short-lived branches and pull requests after the initial bootstrap baseline.
3. Record meaningful architectural decisions as ADRs.
4. Keep documentation close to implementation.
5. Expand CI progressively instead of adding it late.
6. Optimise for correctness, maintainability, and operational clarity over speed.

## Consequences

### Positive

- The repository history becomes part of the portfolio value.
- Architectural intent remains visible over time.
- Review scope stays controlled.
- Documentation and delivery discipline are established early.

### Negative

- Progress may appear slower at first.
- More effort is required for writing and structuring non-code artefacts.
- Early changes need more editorial discipline than a private prototype.

## Notes

This ADR is intentionally about repository behaviour, not application architecture.
Architecture-specific decisions should be captured in later ADRs.
