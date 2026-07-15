import { Metadata } from "./Metadata.js";

/**
 * Base class for all domain entities.
 *
 * Every Entity owns immutable metadata that describes
 * lifecycle information such as version, timestamps,
 * status and audit information.
 */
export abstract class Entity {
  protected readonly _metadata: Metadata;

  protected constructor(metadata: Metadata) {
    this._metadata = metadata;
  }

  /**
   * Entity metadata.
   */
  public get metadata(): Metadata {
    return this._metadata;
  }

  /**
   * Entity identity.
   * Subclasses should override if they expose
   * a strongly typed identifier.
   */
  public get id(): string {
    return this._metadata.id;
  }
}