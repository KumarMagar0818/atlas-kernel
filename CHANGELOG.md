# Changelog

All notable changes to this project will be documented in this file.

The format is inspired by **Keep a Changelog** and follows **Semantic Versioning** principles.

---

## [Unreleased]

### Planned
- Capability query use cases
- Workflow application layer
- Activity application layer
- Task application layer
- Infrastructure repository implementations
- Dependency Injection
- Event Dispatcher

---

## [0.2.0] - 2026-07-17

### Added

#### Capability Feature
- Added `CreateCapabilityCommand`
- Added `CapabilityDto`
- Added `CreateCapabilityValidator`
- Added `CapabilityMapper`
- Added `CreateCapabilityUseCase`
- Added `CapabilityRepository` port

### Improved
- Capability domain now uses strongly typed `CapabilityId`
- Capability architecture aligned with Project feature
- Completed second application vertical slice

### Quality
- Build passes successfully
- All tests passing

---

## [0.1.0] - 2026-07-15

### Added

#### Core
- Entity
- AggregateRoot
- ValueObject
- UniqueEntityId
- Metadata
- ObjectStatus

#### Domain
- AtlasProject
- ProjectId
- ProjectName
- ProjectPurpose
- Industry

#### Application
- CreateProjectCommand
- ProjectDto
- ProjectMapper
- CreateProjectValidator
- CreateProjectUseCase

### Added
- Repository abstractions
- Shared application interfaces
- Unit test infrastructure
- Test builders

### Quality
- TypeScript build passing
- Unit tests passing

---

## Initial Development

Project initialized.

Architecture established using:

- Domain-Driven Design (DDD)
- Clean Architecture
- SOLID Principles
- TypeScript
- Vitest