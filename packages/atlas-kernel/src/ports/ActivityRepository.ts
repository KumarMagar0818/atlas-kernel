import { Repository } from "./Repository.js";
import { Activity } from "../domain/activity/Activity.js";
import { ActivityId } from "../domain/activity/ActivityId.js";

export interface ActivityRepository
  extends Repository<Activity, ActivityId> {}