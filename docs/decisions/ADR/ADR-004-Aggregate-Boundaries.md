# ADR-004: Aggregate Boundaries

**Status:** Accepted

**Date:** 2026-07-08

**Decision Makers:** Atlas Core Team

---

# Context

Atlas models businesses rather than software.

As the domain model grows, relationships between business concepts become increasingly important. A naïve object graph where every entity directly contains its child entities leads to:

- Large object graphs
- Circular dependencies
- Difficult persistence
- High memory usage
- Poor scalability

Example:

```
Capability
 └── Workflow[]
      └── Activity[]
            └── Task[]
```

As businesses grow, a single Capability could own hundreds of Workflows and thousands of Tasks. Loading the complete hierarchy every time is inefficient and makes the domain difficult to maintain.

---

# Decision

Atlas will adopt **Aggregate Boundaries** based on Domain-Driven Design (DDD).

Each major business concept becomes its own Aggregate Root.

```
AtlasProject
    owns CapabilityIds

Capability
    owns WorkflowIds

Workflow
    owns ActivityIds

Activity
    owns TaskIds

Task
    owns its own internal state
```

Aggregates reference the identities of related aggregates instead of embedding complete object graphs.

Repositories are responsible for loading related aggregates when required.

---

# Aggregate Roots

The initial aggregate roots are:

- AtlasProject
- Capability
- Workflow
- Activity
- Task

Each aggregate protects its own business invariants and lifecycle.

---

# Repository Responsibility

Repositories provide access to aggregates.

Examples include:

- ProjectRepository
- CapabilityRepository
- WorkflowRepository
- ActivityRepository
- TaskRepository

Repositories resolve identities into domain objects and persist aggregate changes.

---

# Benefits

This approach provides several advantages:

- Clear aggregate boundaries
- Better scalability
- Smaller object graphs
- Reduced coupling
- Easier persistence
- Improved testability
- Better performance
- Alignment with Domain-Driven Design

---

# Consequences

The domain model will no longer directly embed complete child entities.

Instead of:

```
Capability
    └── Workflow[]
```

Atlas will move toward:

```
Capability
    └── WorkflowId[]
```

Application services and repositories will coordinate loading multiple aggregates when business use cases require them.

---

# Future Work

Following this decision, Atlas will introduce:

1. Repository Interfaces
2. Domain Events
3. Domain Services
4. Specifications
5. Policies
6. Application Layer
7. Infrastructure Layer
8. AI Reasoning Engine

Each layer will build on top of these aggregate boundaries.

---

# Rationale

Atlas is intended to become a Business Knowledge Operating System rather than a traditional CRUD application.

Strong aggregate boundaries provide the architectural foundation required for long-term scalability, maintainability, and AI-driven reasoning.
