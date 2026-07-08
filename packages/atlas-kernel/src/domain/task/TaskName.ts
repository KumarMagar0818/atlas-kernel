import { ValueObject } from "../../value-objects/ValueObject.js";

export class TaskName extends ValueObject<string> {
  constructor(value: string) {
    super(value);

    if (value.trim().length < 3) {
      throw new Error("Task name must contain at least 3 characters.");
    }

    if (value.trim().length > 100) {
      throw new Error("Task name cannot exceed 100 characters.");
    }
  }
}