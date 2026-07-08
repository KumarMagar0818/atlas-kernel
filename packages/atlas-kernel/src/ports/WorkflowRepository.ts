import { Repository } from "./Repository.js";
import { Workflow } from "../domain/workflow/Workflow.js";
import { WorkflowId } from "../domain/workflow/WorkFlowId.js";

export interface WorkflowRepository
  extends Repository<Workflow, WorkflowId> {}