import { IMapper } from "../../shared/interfaces/IMapper.js";
import { ProjectDto } from "../dto/ProjectDto.js";
import { AtlasProject } from "../../../domain/project/AtlasProject.js";

export class ProjectMapper
  implements IMapper<AtlasProject, ProjectDto>
{
  public toDTO(domain: AtlasProject): ProjectDto {
    return {
      id: domain.projectId.toString(),

      name: domain.name.value,
      purpose: domain.purpose.value,
      industry: domain.industry.value,

      version: domain.metadata.version,

      createdAt: domain.metadata.createdAt,
      updatedAt: domain.metadata.updatedAt,

      createdBy: domain.metadata.createdBy,
      updatedBy: domain.metadata.updatedBy,
    };
  }
}