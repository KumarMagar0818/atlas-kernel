import { Metadata } from "../../core/Metadata.js";
import { CapabilityName } from "./CapabilityName.js";
import { Workflow } from "../workflow/Workflow.js";
import { CapabilityId } from "./CapabilityId.js";

export interface CapabilityProps {
  metadata: Metadata;

  id: CapabilityId;
  name: CapabilityName;

  description?: string;

  workflows?: Workflow[];
}