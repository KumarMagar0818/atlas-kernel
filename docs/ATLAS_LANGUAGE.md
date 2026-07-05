# Atlas Language Specification (ALS)

Version: 1.0
Status: Draft
Owner: Atlas Core Team

---

# Purpose

The Atlas Language Specification defines the official business vocabulary used throughout the Atlas Platform.

Every engine, module, AI prompt, export, validation rule, and business model must use these definitions consistently.

Atlas does not model software first.

Atlas models businesses.

---

# Core Philosophy

Businesses are composed of intent.

Intent becomes structure.

Structure becomes software.

Atlas exists to translate human business intent into structured, executable solution blueprints.

---

# Business Hierarchy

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

This hierarchy is the canonical model of Atlas.

---

# Definitions

## Outcome

A measurable business result that the organization wants to achieve.

Examples

- Increase customer retention
- Reduce operational cost
- Improve patient care
- Increase student success

---

## Purpose

The primary reason the project exists.

Purpose translates business outcomes into actionable direction.

Examples

- Manage the student lifecycle
- Automate clinic operations
- Simplify inventory management

---

## Capability

A business ability the organization must possess.

Capabilities remain relatively stable over time.

Examples

- Admissions
- Billing
- Inventory Management
- Scheduling

---

## Workflow

A repeatable business flow that delivers value.

A workflow consists of Activities.

Examples

- Student Admission
- Patient Registration
- Order Fulfillment

---

## Activity

A meaningful business step inside a workflow.

Activities consist of Tasks.

Examples

- Verify documents
- Collect payment
- Assign classroom

---

## Task

The smallest executable unit of work.

Tasks are atomic.

Examples

- Upload ID proof
- Generate invoice
- Send SMS notification

---

## Actor

A person, organization, or software system participating in the business.

Examples

- Student
- Teacher
- Receptionist
- Stripe
- Twilio

---

## Business Rule

A constraint that must always be true.

Examples

A student cannot enroll before fee payment.

Invoices cannot be generated without customer information.

---

## Integration

An external system connected to the business.

Examples

Stripe

Twilio

Google Calendar

Canvas LMS

---

# Engineering Principles

1. The business model is the source of truth.

2. Software is generated from business models.

3. Every object must represent a business concept.

4. Every business concept owns its own validation.

5. AI assists reasoning but does not define the business language.

6. Atlas language is framework independent.

7. Business terminology takes precedence over technical terminology.

---

# Future Concepts

Reserved for future versions.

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

---

End of Specification
