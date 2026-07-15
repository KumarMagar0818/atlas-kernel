import { IndustryType } from "../../../value-objects/IndustryType.js";

/**
 * Represents a Project that can be safely exposed
 * outside of the Atlas Domain.
 */
export interface ProjectDto {
  id: string;

  name: string;

  purpose: string;

  industry: IndustryType;

  version: number;

  createdAt: Date;
  updatedAt: Date;

  createdBy: string;
  updatedBy: string;
}