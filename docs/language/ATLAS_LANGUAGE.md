# Atlas Language Specification (ALS)

**Version:** 1.0
**Status:** Draft
**Owner:** Atlas Core Team

---

# 1. Purpose

The Atlas Language Specification (ALS) defines the official business vocabulary used throughout the Atlas Platform.

Every engine, module, AI prompt, export, validation rule, business model, API, and user interface must use these definitions consistently.

Atlas does not model software first.

Atlas models businesses.

Software, documentation, AI workflows, and solution blueprints are outputs generated from the business model.

---

# 2. Scope

This specification defines the universal business language of Atlas.

It is independent of:

- Programming languages
- Databases
- Frameworks
- AI models
- Cloud providers
- User interface technologies

Every implementation of Atlas must conform to this specification regardless of technology.

---

# 3. Core Philosophy

Businesses are composed of intent.

Intent becomes structure.

Structure becomes executable solutions.

Atlas exists to translate human business intent into structured, executable solution blueprints.

The business model is always the source of truth.

---

# 4. Business Hierarchy

```text
Outcome
    ↓
Purpose
    ↓
Capability
    ↓
Workflow
    ↓
Activity
    ↓
Task
          ↘
          Actor

Business Rules constrain every level.
Integrations support Workflows and Tasks.
```

This hierarchy represents the canonical business model used throughout Atlas.

---

# 5. Business Concepts

## Outcome

A measurable business result that the organization wants to achieve.

Examples:

- Increase customer retention
- Reduce operational cost
- Improve patient care
- Increase student success

---

## Purpose

The primary reason the project exists.

Purpose translates business outcomes into actionable business direction.

Examples:

- Manage the student lifecycle
- Automate clinic operations
- Simplify inventory management

---

## Capability

A business ability the organization must possess.

Capabilities remain relatively stable over time.

Examples:

- Admissions
- Billing
- Inventory Management
- Scheduling

---

## Workflow

A repeatable business flow that delivers value.

A Workflow consists of one or more Activities.

Examples:

- Student Admission
- Patient Registration
- Order Fulfillment

---

## Activity

A meaningful business step within a Workflow.

An Activity consists of one or more Tasks.

Examples:

- Verify documents
- Collect payment
- Assign classroom

---

## Task

The smallest executable unit of business work.

Tasks are atomic and cannot be meaningfully divided further.

Examples:

- Upload ID proof
- Generate invoice
- Send SMS notification

---

## Actor

A person, organization, department, or software system that performs or participates in business work.

Examples:

- Student
- Teacher
- Receptionist
- Stripe
- Twilio

---

## Business Rule

A constraint that must always be true.

Business Rules never perform work.

They constrain business behavior.

Examples:

- A student cannot enroll before fee payment.
- Invoices cannot be generated without customer information.

---

## Integration

An external system connected to the business.

Integrations support business execution but do not define business behavior.

Examples:

- Stripe
- Twilio
- Google Calendar
- Canvas LMS

---

# 6. Relationship Rules

The following relationships are valid:

- Purpose owns Capabilities.
- Capability owns Workflows.
- Workflow owns Activities.
- Activity owns Tasks.
- Tasks are performed by one or more Actors.
- Business Rules constrain Capabilities, Workflows, Activities, and Tasks.
- Integrations support Workflows and Tasks.

Relationships outside these rules require an Architectural Decision Record (ADR).

---

# 7. Invariants

The following rules must always remain true:

- Every Project has at least one Purpose.
- Every Capability belongs to exactly one Project.
- Every Workflow belongs to exactly one Capability.
- Every Activity belongs to exactly one Workflow.
- Every Task belongs to exactly one Activity.
- Every Task has at least one Actor.
- Business Rules constrain behavior but never perform work.
- Integrations never own business logic.

---

# 8. Engineering Principles

1. The business model is the source of truth.
2. Software is generated from business models.
3. Every object must represent a business concept.
4. Every business concept owns its own validation.
5. AI assists reasoning but does not define the business language.
6. Atlas language is framework independent.
7. Business terminology takes precedence over technical terminology.
8. Every business concept must answer a business question.

---

# 9. Future Concepts

The following concepts are reserved for future versions of the Atlas Language:

- Policy
- Goal
- Metric
- KPI
- Decision
- Event
- Risk
- Compliance
- Asset
- Resource

These concepts will be introduced only after they can be precisely defined within the Atlas ontology.

---

# 10. Governance

This document is the canonical specification for the Atlas business language.

Any modification to the concepts, relationships, or invariants defined here must be reviewed and documented through an Architectural Decision Record (ADR) before implementation.

All future domain models, reasoning engines, AI prompts, APIs, and generators must remain consistent with this specification.

---

**End of Atlas Language Specification v1.0**
