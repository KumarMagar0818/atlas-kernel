import { ValueObject } from "../../value-objects/ValueObject.js";

export class ActivityName extends ValueObject<string> {
  constructor(value: string) {
    super(value);

    if (value.trim().length < 3) {
      throw new Error("Activity name must contain at least 3 characters.");
    }

    if (value.trim().length > 100) {
      throw new Error("Activity name cannot exceed 100 characters.");
    }
  }
}