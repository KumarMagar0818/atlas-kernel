/**
 * Represents a Capability that can be safely exposed
 * outside of the Atlas Domain.
 */
export interface CapabilityDto {

  id: string;

  name: string;

  description?: string;

  workflowCount: number;

  version: number;

  createdAt: Date;
  updatedAt: Date;

  createdBy: string;
  updatedBy: string;

}