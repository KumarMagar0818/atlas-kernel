import { ICommand } from "../../shared/interfaces/ICommand.js";

/**
 * Command used to request creation of a new Atlas Project.
 */
export class CreateProjectCommand implements ICommand {

  constructor(
    public readonly name: string,
    public readonly purpose: string,
    public readonly industry: string,
    public readonly createdBy: string
  ) {}

}