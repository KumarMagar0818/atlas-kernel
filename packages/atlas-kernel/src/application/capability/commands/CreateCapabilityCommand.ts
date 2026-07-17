import { ICommand } from "../../shared/interfaces/ICommand.js";

/**
 * Command used to request creation of a new Capability.
 */
export class CreateCapabilityCommand implements ICommand {

  constructor(
    public readonly name: string,
    public readonly description: string | undefined,
    public readonly createdBy: string
  ) {}

}