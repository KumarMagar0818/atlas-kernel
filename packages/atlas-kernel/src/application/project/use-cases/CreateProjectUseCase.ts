import { ObjectStatus } from "../../../core/ObjectStatus.js";

import { AtlasProject } from "../../../domain/project/AtlasProject.js";
import { ProjectId } from "../../../domain/project/ProjectId.js";

import { Industry } from "../../../value-objects/Industry.js";
import { IndustryType } from "../../../value-objects/IndustryType.js";
import { ProjectName } from "../../../value-objects/ProjectName.js";
import { ProjectPurpose } from "../../../value-objects/ProjectPurpose.js";

import { ProjectRepository } from "../../../ports/ProjectRepository.js";

import { IIdGenerator } from "../../shared/interfaces/IIdGenerator.js";
import { IUseCase } from "../../shared/interfaces/IUseCase.js";

import { CreateProjectCommand } from "../commands/CreateProjectCommand.js";
import { ProjectDto } from "../dto/ProjectDto.js";
import { ProjectMapper } from "../mapping/ProjectMapper.js";
import { CreateProjectValidator } from "../validators/CreateProjectValidator.js";

export class CreateProjectUseCase
  implements IUseCase<CreateProjectCommand, ProjectDto>
{
  constructor(
    private readonly repository: ProjectRepository,
    private readonly validator: CreateProjectValidator,
    private readonly mapper: ProjectMapper,
    private readonly idGenerator: IIdGenerator
  ) {}

  public async execute(
    command: CreateProjectCommand
  ): Promise<ProjectDto> {

    // 1. Validate command
    this.validator.validate(command);

    // 2. Generate Project ID
    const id = this.idGenerator.generate();

    // 3. Create domain aggregate
    const project = AtlasProject.create({
      id: new ProjectId(id),

      metadata: {
        id,
        status: ObjectStatus.ACTIVE,
        version: 1,
        createdAt: new Date(),
        updatedAt: new Date(),
        createdBy: command.createdBy,
        updatedBy: command.createdBy,
      },

      name: ProjectName.create(command.name),

      purpose: ProjectPurpose.create(
        command.purpose
      ),

      industry: Industry.create(
        command.industry as IndustryType
      ),
    });

    // 4. Persist
    await this.repository.save(project);

    // 5. Return DTO
    return this.mapper.toDTO(project);
  }
}