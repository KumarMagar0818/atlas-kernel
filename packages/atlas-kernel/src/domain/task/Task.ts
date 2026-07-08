import { Entity } from "../../core/Entity.js";
import { TaskId } from "./TaskId.js";
import { TaskName } from "./TaskName.js";
import { TaskProps } from "./TaskProps.js";

export class Task extends Entity {
  private _taskId: TaskId;
  private _name: TaskName;
  private _description?: string;

  private constructor(props: TaskProps) {
    super(props.metadata);

    this._taskId = props.id;
    this._name = props.name;
    this._description = props.description;
  }

  public static create(props: TaskProps): Task {
    return new Task(props);
  }

  public get taskId(): TaskId {
    return this._taskId;
  }

  public get name(): TaskName {
    return this._name;
  }

  public get description(): string | undefined {
    return this._description;
  }

  public rename(name: TaskName): void {
    this._name = name;
  }

  public changeDescription(description?: string): void {
    this._description = description;
  }
}