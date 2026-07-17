import { IMapper } from "../../shared/interfaces/IMapper.js";

import { Capability } from "../../../domain/capability/Capability.js";

import { CapabilityDto } from "../dto/CapabilityDto.js";

export class CapabilityMapper
  implements IMapper<Capability, CapabilityDto>
{
  public toDTO(domain: Capability): CapabilityDto {

    return {

      id: domain.capabilityId.toString(),

      name: domain.name.value,

      description: domain.description,

      workflowCount: domain.workflowIds.length,

      version: domain.metadata.version,

      createdAt: domain.metadata.createdAt,
      updatedAt: domain.metadata.updatedAt,

      createdBy: domain.metadata.createdBy,
      updatedBy: domain.metadata.updatedBy

    };
  }

}