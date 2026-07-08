import { Metadata } from "../../core/Metadata.js";
import { TaskId } from "./TaskId.js";
import { TaskName } from "./TaskName.js";

export interface TaskProps {
  metadata: Metadata;

  id: TaskId;
  name: TaskName;

  description?: string;
}