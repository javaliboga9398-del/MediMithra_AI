# Architecture Decision Records

Use this file as an index. Add one record per material decision.

## ADR-001 — Modular repository with four owned modules
- Status: PROPOSED — requires team approval
- Date: YYYY-MM-DD
- Context: Four teammates own frontend, backend/database, AI and communication.
- Decision: Keep separate module directories in one repository for shared contracts and easier integration.
- Consequences: Module boundaries and ownership must be respected; cross-module changes need coordination.

## ADR-002 — Central backend as data-access boundary
- Status: PROPOSED — requires team approval
- Context: Multiple clients and services need patient data.
- Decision: Frontend and communication adapters do not access PostgreSQL directly; backend enforces authorization and persistence.
- Consequences: Backend APIs and service contracts must be maintained.

## ADR-003 — Shared AI interface across channels
- Status: PROPOSED — requires team approval
- Context: Web, phone and WhatsApp should provide consistent AI behavior.
- Decision: Normalize channel input into one versioned AI request schema and return one validated response schema.
- Consequences: Channel adapters must not duplicate medical reasoning.

## ADR template
### ADR-NNN — Title
- Status: PROPOSED / ACCEPTED / REJECTED / SUPERSEDED
- Date:
- Owners:
- Context:
- Options considered:
- Decision:
- Rationale:
- Consequences:
- Evidence/links:
