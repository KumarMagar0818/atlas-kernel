import { Entity } from "../../core/Entity.js";
import { TaskId } from "../task/TaskId.js";
import { ActivityId } from "./ActivityId.js";
import { ActivityName } from "./ActivityName.js";
import { ActivityProps } from "./ActivityProps.js";

export class Activity extends Entity {

  private _activityId: ActivityId;
  private _name: ActivityName;
  private _description?: string;

  private readonly _taskIds: TaskId[];

  private constructor(props: ActivityProps) {
    super(props.metadata);

    this._activityId = props.id;
    this._name = props.name;
    this._description = props.description;

    this._taskIds = props.taskIds ?? [];
  }

  public static create(props: ActivityProps): Activity {
    return new Activity(props);
  }

  public get activityId(): ActivityId {
    return this._activityId;
  }

  public get name(): ActivityName {
    return this._name;
  }

  public get description(): string | undefined {
    return this._description;
  }

  public get taskIds(): readonly TaskId[] {
    return this._taskIds;
  }

  public rename(name: ActivityName): void {
    this._name = name;
  }

  public changeDescription(description?: string): void {
    this._description = description;
  }

  public addTask(id: TaskId): void {
    this._taskIds.push(id);
  }

  public removeTask(id: TaskId): void {
    const index = this._taskIds.findIndex(
      taskId => taskId === id
    );

    if (index >= 0) {
      this._taskIds.splice(index, 1);
    }
  }
}