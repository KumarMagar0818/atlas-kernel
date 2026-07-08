import { Repository } from "./Repository.js";
import { Capability } from "../domain/capability/Capability.js";
import { CapabilityId } from "../domain/capability/CapabilityId.js";

export interface CapabilityRepository
  extends Repository<Capability, CapabilityId> {}