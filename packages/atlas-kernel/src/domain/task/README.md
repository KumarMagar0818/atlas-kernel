# Task

## Business Definition

A Task is the smallest executable unit of work within an Activity.

Tasks are atomic and represent work that can be performed by a person, a software system, or an AI agent.

## Examples

- Upload ID Proof
- Verify Aadhaar
- Collect Payment
- Generate Invoice
- Send WhatsApp Notification

## Ownership

Workflow → Activity → Task

## Responsibilities

- Maintain business identity
- Represent an atomic business action
- Own business metadata
- Allow controlled updates to its business state

## Invariants

- Every Task belongs to exactly one Activity.
- Every Task has a valid TaskName.
- Every Task has a unique TaskId.

## Future Enhancements

The Task entity may later support:

- Task status
- Assigned Actor
- Business Rules
- Integrations
- Preconditions
- Outputs
- AI execution metadata
- Priority
- Estimated duration