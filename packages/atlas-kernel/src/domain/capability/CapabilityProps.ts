import { Metadata } from "../../core/Metadata.js";
import { WorkflowId } from "../workflow/WorkFlowId.js";
import { CapabilityName } from "./CapabilityName.js";

export interface CapabilityProps {

  metadata: Metadata;

  name: CapabilityName;

  description?: string;

  workflowIds?: WorkflowId[];
}