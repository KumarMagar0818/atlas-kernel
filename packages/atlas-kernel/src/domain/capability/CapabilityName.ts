import { ValueObject } from "../../value-objects/ValueObject.js";

export class CapabilityName extends ValueObject<string> {

  private constructor(value: string) {
    super(value);
  }

  public static create(value: string): CapabilityName {

    const trimmed = value.trim();

    if (trimmed.length < 3) {
      throw new Error(
        "Capability name must contain at least 3 characters."
      );
    }

    if (trimmed.length > 100) {
      throw new Error(
        "Capability name cannot exceed 100 characters."
      );
    }

    return new CapabilityName(trimmed);
  }

  public get value(): string {
    return this.props;
  }

}