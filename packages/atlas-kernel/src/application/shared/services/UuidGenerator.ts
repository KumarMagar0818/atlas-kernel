import { randomUUID } from "node:crypto";

import { IIdGenerator } from "../interfaces/IIdGenerator.js";

/**
 * Generates RFC 4122 Version 4 UUIDs.
 */
export class UuidGenerator implements IIdGenerator {
  public generate(): string {
    return randomUUID();
  }
}