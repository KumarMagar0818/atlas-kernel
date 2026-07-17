import { CreateCapabilityCommand } from "../commands/CreateCapabilityCommand.js";

export class CreateCapabilityValidator {

  public validate(command: CreateCapabilityCommand): void {

    if (command.name.trim().length < 3) {
      throw new Error(
        "Capability name must contain at least 3 characters."
      );
    }

    if (command.name.trim().length > 100) {
      throw new Error(
        "Capability name cannot exceed 100 characters."
      );
    }

    if (
      command.description &&
      command.description.length > 500
    ) {
      throw new Error(
        "Capability description cannot exceed 500 characters."
      );
    }

    if (command.createdBy.trim().length === 0) {
      throw new Error(
        "CreatedBy is required."
      );
    }
  }

}