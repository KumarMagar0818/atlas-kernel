import { Metadata } from "../../core/Metadata.js"; 
import { ActivityId } from "./ActivityId.js";
import { ActivityName } from "./ActivityName.js";

export interface ActivityProps {
  metadata: Metadata;

  id: ActivityId;
  name: ActivityName;

  description?: string;
}