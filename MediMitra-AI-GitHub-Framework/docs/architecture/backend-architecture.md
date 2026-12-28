# Backend Architecture

Proposed stack: Python, FastAPI, PostgreSQL, SQLAlchemy, Pydantic and a migration tool such as Alembic. Confirm dependency choices before adding them.

Suggested layers:
- `routers/`: HTTP routing and dependency wiring.
- `schemas/`: Pydantic request/response contracts.
- `services/`: business logic.
- `models/`: persistence models.
- `repositories/` (optional): data access abstraction where useful.
- `integrations/`: AI and communication service adapters.
- `core/`: configuration, auth and shared concerns.

Backend responsibilities:
- Authentication and authorization.
- Patient and caregiver access rules.
- Data validation and persistence.
- Appointment/medication workflows if in scope.
- AI and communication orchestration.
- Audit and privacy-aware operational events.
