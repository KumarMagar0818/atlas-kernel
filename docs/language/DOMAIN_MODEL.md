# Atlas Domain Model

**Version:** 1.0
**Status:** Draft
**Owner:** Atlas Core Team

---

# 1. Purpose

The Atlas Domain Model defines the structural relationships between all core business concepts used by the Atlas Platform.

While the Atlas Language Specification defines the meaning of each concept, this document defines how those concepts are organized, owned, and related.

This document serves as the blueprint for implementing the Atlas Domain Model in code.

---

# 2. Domain Hierarchy

```text
AtlasProject
│
├── Purpose
│
├── Capability
│   │
│   ├── Workflow
│   │   │
│   │   ├── Activity
│   │   │   │
│   │   │   ├── Task
│   │   │   │   ├── Actor
│   │   │   │   ├── BusinessRule
│   │   │   │   └── Integration
```

This hierarchy represents ownership within the Atlas Domain.

---

# 3. Aggregate Roots

The following concepts are Aggregate Roots:

* AtlasProject

Future versions may introduce additional Aggregate Roots when justified by business complexity.

---

# 4. Entities

Entities possess identity and lifecycle.

Current entities:

* AtlasProject
* Capability
* Workflow
* Activity
* Task

Future entities:

* Actor
* BusinessRule
* Integration

Each Entity has:

* Identity
* Metadata
* Version
* Status

---

# 5. Value Objects

Value Objects have no identity.

They represent immutable business values.

Examples:

* ProjectName
* ProjectPurpose
* Industry
* CapabilityName
* WorkflowName
* ActivityName
* TaskName

---

# 6. Ownership Rules

AtlasProject owns one or more Capabilities.

Capability owns one or more Workflows.

Workflow owns one or more Activities.

Activity owns one or more Tasks.

Tasks reference one or more Actors.

Tasks may reference Business Rules.

Tasks may reference Integrations.

Ownership implies lifecycle responsibility.

Deleting a parent concept removes all owned child concepts unless explicitly migrated.

---

# 7. Cardinality

| Relationship          | Cardinality |
| --------------------- | ----------- |
| Project → Capability  | 1..N        |
| Capability → Workflow | 1..N        |
| Workflow → Activity   | 1..N        |
| Activity → Task       | 1..N        |
| Task → Actor          | 1..N        |
| Task → BusinessRule   | 0..N        |
| Task → Integration    | 0..N        |

---

# 8. Aggregate Boundaries

Aggregate boundaries enforce consistency.

Within an Aggregate:

* Business invariants are enforced.
* Changes are transactional.
* Internal objects cannot be modified directly from outside the Aggregate.

External systems communicate through Aggregate Roots only.

---

# 9. Lifecycle

Every Entity progresses through a lifecycle.

```text
Draft
    ↓
Active
    ↓
Deprecated
    ↓
Archived
```

Lifecycle transitions must respect business rules.

---

# 10. Validation

Validation occurs at multiple levels.

* Value Objects validate their own data.
* Entities validate business invariants.
* Aggregate Roots validate aggregate consistency.
* Domain Services validate cross-aggregate operations.

Validation must never be delegated to the user interface.

---

# 11. Domain Events

Significant business changes produce Domain Events.

Examples:

* ProjectCreated
* CapabilityCreated
* WorkflowCreated
* ActivityCompleted
* TaskAssigned

Domain Events describe what has already happened.

---

# 12. Future Expansion

The domain model is designed to support future concepts without restructuring.

Future additions include:

* Policy
* Decision
* Goal
* KPI
* Risk
* Resource
* Asset
* Knowledge Graph

These concepts must integrate through the Atlas Language Specification before implementation.

---

# 13. Design Principles

* Business concepts drive software structure.
* Aggregate boundaries protect consistency.
* Every Entity answers a business question.
* Every Value Object represents a business value.
* Relationships are explicit.
* Ownership is unambiguous.
* Business terminology takes precedence over technical terminology.
* Domain knowledge evolves through Architectural Decision Records (ADRs).

---

**End of Atlas Domain Model v1.0**
