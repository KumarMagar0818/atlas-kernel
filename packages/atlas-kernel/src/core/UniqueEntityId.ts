import { ValueObject } from "../value-objects/ValueObject.js";

export class UniqueEntityId extends ValueObject<string> {
  constructor(value: string) {
    if (!value || value.trim().length === 0) {
      throw new Error("UniqueEntityId cannot be empty.");
    }

    super(value);
  }
}