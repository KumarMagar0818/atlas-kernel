import { ValueObject } from "../../value-objects/ValueObject.js";

export class CapabilityId extends ValueObject<string> {
  private constructor(value: string) {
    super(value);
  }

  public static create(value: string): CapabilityId {
    return new CapabilityId(value);
  }
}