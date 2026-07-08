import { ValueObject } from "../../value-objects/ValueObject.js";

export class WorkflowId extends ValueObject<string> {
  constructor(value: string) {
    super(value);

    if (value.trim().length === 0) {
      throw new Error("Workflow ID cannot be empty.");
    }
  }
}
