import { IValidator } from "../../shared/interfaces/IValidator.js";
import { CreateProjectCommand } from "../commands/CreateProjectCommand.js";

/**
 * Validates a CreateProjectCommand before it is
 * executed by the use case.
 */
export class CreateProjectValidator
  implements IValidator<CreateProjectCommand>
{
  public validate(command: CreateProjectCommand): void {
    if (!command.name.trim()) {
      throw new Error("Project name is required.");
    }

    if (!command.purpose.trim()) {
      throw new Error("Project purpose is required.");
    }

    if (!command.industry.trim()) {
      throw new Error("Industry is required.");
    }

    if (!command.createdBy.trim()) {
      throw new Error("CreatedBy is required.");
    }
  }
}