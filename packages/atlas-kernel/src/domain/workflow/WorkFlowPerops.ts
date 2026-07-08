import { Metadata } from "../../core/Metadata.js";
import { ActivityId } from "../activity/ActivityId.js";
import { WorkflowId } from "./WorkFlowId.js";
import { WorkflowName } from "./WorkFlowName.js";

export interface WorkflowProps {

  metadata: Metadata;

  id: WorkflowId;

  name: WorkflowName;

  description?: string;

  activityIds?: ActivityId[];
}