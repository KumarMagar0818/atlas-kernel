# ADR-005: Application Layer

**Status:** Accepted

**Date:** 2026-07-08

**Decision Makers:** Atlas Core Team

---

# Context

Atlas follows a Domain-Driven Design (DDD) architecture where the domain model represents the business and its rules.

As the platform evolves, business operations will involve multiple aggregates, repositories, validations, and external services. Embedding this orchestration directly into domain entities would tightly couple business logic with application concerns and make the system difficult to maintain.

A dedicated Application Layer is required to coordinate business use cases while keeping the domain model focused on business behavior.

---

# Decision

Atlas will introduce an **Application Layer** responsible for orchestrating business use cases.

The Application Layer coordinates interactions between:

- Domain Aggregates
- Repository Interfaces
- Domain Services
- Infrastructure Components

The Application Layer does **not** contain business rules. Business rules remain inside the Domain Layer.

---

# Responsibilities

The Application Layer is responsible for:

- Executing business use cases
- Coordinating multiple aggregates
- Loading and saving aggregates through repositories
- Validating application input
- Managing transactions
- Publishing domain events
- Returning DTOs or operation results

---

# Folder Structure

```text
application/
├── commands/
├── dto/
├── queries/
├── services/
└── use-cases/
```

---

# Commands

Commands represent user intent.

Examples:

- CreateProjectCommand
- CreateCapabilityCommand
- CreateWorkflowCommand
- RenameProjectCommand
- CompleteTaskCommand

Commands contain only the data required to perform an operation.

---

# Queries

Queries represent read operations.

Examples:

- GetProjectByIdQuery
- SearchCapabilitiesQuery
- GetWorkflowQuery

Queries never modify the system state.

---

# Use Cases

A use case performs a single business operation.

Examples:

- CreateProjectUseCase
- CreateWorkflowUseCase
- AssignCapabilityUseCase
- CompleteTaskUseCase

A use case coordinates domain objects but does not implement business rules that belong to the domain.

---

# Services

Application Services coordinate multiple use cases or external interactions.

Examples include:

- BlueprintGenerationService
- ProjectImportService
- ProjectExportService

Application Services are orchestration components rather than business entities.

---

# Dependency Rule

Dependencies flow inward.

```text
Presentation
      │
      ▼
Application
      │
      ▼
Domain
```

The Domain Layer has no dependency on the Application Layer.

The Application Layer depends on Domain abstractions and repository interfaces.

Infrastructure implements repository interfaces without affecting the domain model.

---

# Benefits

This architecture provides:

- Clear separation of responsibilities
- Independent domain model
- Testable business use cases
- Replaceable infrastructure
- Improved maintainability
- Better scalability
- Consistent execution of business operations

---

# Consequences

All business actions in Atlas must be implemented as application use cases.

Domain entities should never:

- Access repositories directly
- Execute database operations
- Depend on infrastructure
- Communicate with external systems

Instead, the Application Layer coordinates these responsibilities.

---

# Future Work

The Application Layer will evolve to support:

1. Command Handlers
2. Query Handlers
3. Domain Event Dispatching
4. Transaction Management
5. Authorization
6. Validation Pipeline
7. AI-Orchestrated Business Workflows

---

# Rationale

Atlas is designed as a Business Knowledge Operating System.

Separating business behavior from application orchestration ensures that the domain model remains stable while allowing application workflows, infrastructure, and AI capabilities to evolve independently.

This decision establishes a clean architectural boundary between business logic and execution logic, providing a scalable foundation for future development.
