import { randomUUID } from "node:crypto";

import { Metadata } from "../../src/core/Metadata.js";
import { ObjectStatus } from "../../src/core/ObjectStatus.js";

export class MetadataBuilder {

  public static build(
    overrides: Partial<Metadata> = {}
  ): Metadata {

    return {
      id: randomUUID(),

      status: ObjectStatus.ACTIVE,

      version: 1,

      createdAt: new Date(),
      updatedAt: new Date(),

      createdBy: "test",
      updatedBy: "test",

      ...overrides
    };
  }

}