import { Metadata } from "../../core/Metadata.js";
import { CapabilityName } from "./CapabilityName.js";

export interface CapabilityProps {
  metadata: Metadata;

  name: CapabilityName;
  description?: string;
}