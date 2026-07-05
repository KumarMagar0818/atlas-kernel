import { Metadata } from "../../core/Metadata.js";
import { Industry } from "../../value-objects/Industry.js";
import { ProjectName } from "../../value-objects/ProjectName.js";
import { ProjectPurpose } from "../../value-objects/ProjectPurpose.js";

export interface AtlasProjectProps {
  metadata: Metadata;

  name: ProjectName;
  purpose: ProjectPurpose;
  industry: Industry;
}