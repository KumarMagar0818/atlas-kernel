import { Entity } from "./Entity.js";
import { Metadata } from "./Metadata.js"; // 1. Added this import

/**
 * Represents a contract for all Domain Events in the system.
 */
export interface DomainEvent {
  readonly occurredAt: Date;
  readonly eventName: string;
}

/**
 * Base AggregateRoot class that handles tracking domain events.
 */
export abstract class AggregateRoot extends Entity {
  private readonly domainEvents: DomainEvent[] = [];

  /**
   * 2. Added constructor to pass metadata up to the Entity parent class
   */
  protected constructor(metadata: Metadata) {
    super(metadata);
  }

  /**
   * Registers a new domain event for this aggregate.
   */
  protected addDomainEvent(event: DomainEvent): void {
    this.domainEvents.push(event);
  }

  /**
   * Retrieves all recorded domain events.
   */
  public getDomainEvents(): readonly DomainEvent[] {
    return this.domainEvents;
  }

  /**
   * Clears the event queue (usually called after events are successfully dispatched).
   */
  public clearDomainEvents(): void {
    this.domainEvents.length = 0;
  }
  
}