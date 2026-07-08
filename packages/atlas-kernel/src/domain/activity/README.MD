# Activity

## Business Definition

An Activity is a meaningful business step within a Workflow.

An Activity groups related Tasks that together accomplish a specific part of the business process.

## Examples

- Verify Documents
- Collect Payment
- Assign Classroom
- Review Application

## Ownership

Workflow → Activity → Task

## Responsibilities

- Maintain business identity
- Represent a meaningful business step
- Own business metadata
- Allow controlled updates to its business state

## Invariants

- Every Activity belongs to exactly one Workflow.
- Every Activity has a valid ActivityName.
- Every Activity has a unique ActivityId.
