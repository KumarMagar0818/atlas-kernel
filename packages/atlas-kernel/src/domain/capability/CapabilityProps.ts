import { Metadata } from "../../core/Metadata.js";
import { WorkflowId } from "../workflow/WorkFlowId.js";
import { CapabilityId } from "./CapabilityId.js";
import { CapabilityName } from "./CapabilityName.js";

export interface CapabilityProps {

  metadata: Metadata;

  id: CapabilityId;

  name: CapabilityName;

  description?: string;

  workflowIds?: WorkflowId[];

}