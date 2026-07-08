import { Entity } from "../../core/Entity.js";
import { ActivityId } from "./ActivityId.js";
import { ActivityName } from "./ActivityName.js";
import { ActivityProps } from "./ActivityProps.js";

export class Activity extends Entity {
  private _activityId: ActivityId;
  private _name: ActivityName;
  private _description?: string;

  private constructor(props: ActivityProps) {
    super(props.metadata);

    this._activityId = props.id;
    this._name = props.name;
    this._description = props.description;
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

  public rename(name: ActivityName): void {
    this._name = name;
  }

  public changeDescription(description?: string): void {
    this._description = description;
  }
}