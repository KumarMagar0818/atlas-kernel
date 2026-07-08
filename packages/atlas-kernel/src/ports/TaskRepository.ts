import { Repository } from "./Repository.js";
import { Task } from "../domain/task/Task.js";
import { TaskId } from "../domain/task/TaskId.js";

export interface TaskRepository
  extends Repository<Task, TaskId> {}