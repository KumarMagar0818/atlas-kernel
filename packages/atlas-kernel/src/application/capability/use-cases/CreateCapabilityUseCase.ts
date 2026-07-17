import { ObjectStatus } from "../../../core/ObjectStatus.js";

import { Capability } from "../../../domain/capability/Capability.js";
import { CapabilityId } from "../../../domain/capability/CapabilityId.js";
import { CapabilityName } from "../../../domain/capability/CapabilityName.js";

import { CapabilityRepository } from "../../../ports/CapabilityRepository.js";

import { IIdGenerator } from "../../shared/interfaces/IIdGenerator.js";
import { IUseCase } from "../../shared/interfaces/IUseCase.js";

import { CreateCapabilityCommand } from "../commands/CreateCapabilityCommand.js";
import { CapabilityDto } from "../dto/CapabilityDto.js";
import { CapabilityMapper } from "../mapping/CapabilityMapper.js";
import { CreateCapabilityValidator } from "../validators/CreateCapabilityValidator.js";

export class CreateCapabilityUseCase
  implements IUseCase<CreateCapabilityCommand, CapabilityDto>
{
  constructor(
    private readonly repository: CapabilityRepository,
    private readonly validator: CreateCapabilityValidator,
    private readonly mapper: CapabilityMapper,
    private readonly idGenerator: IIdGenerator
  ) {}

  public async execute(
    command: CreateCapabilityCommand
  ): Promise<CapabilityDto> {

    // 1. Validate
    this.validator.validate(command);

    // 2. Generate Id
    const id = this.idGenerator.generate();

    // 3. Create Domain Object
    const capability = Capability.create({

      id: new CapabilityId(id),

      metadata: {
        id,
        status: ObjectStatus.ACTIVE,
        version: 1,
        createdAt: new Date(),
        updatedAt: new Date(),
        createdBy: command.createdBy,
        updatedBy: command.createdBy
      },

      name: CapabilityName.create(command.name),

      description: command.description,

      workflowIds: []

    });

    // 4. Persist
    await this.repository.save(capability);

    // 5. Return DTO
    return this.mapper.toDTO(capability);
  }
}