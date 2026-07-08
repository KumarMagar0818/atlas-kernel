import { Entity } from "../../core/Entity.js";

import { WorkflowId } from "./WorkFlowId.js";
import { WorkflowName } from "./WorkFlowName.js"
import { WorkflowProps } from "./WorkFlowPerops.js"

export class Workflow extends Entity {
  private _workflowId: WorkflowId;
  private _name: WorkflowName;
  private _description?: string;

  private constructor(props: WorkflowProps) {
    super(props.metadata);

    this._workflowId = props.id;
    this._name = props.name;
    this._description = props.description;
  }

  public static create(props: WorkflowProps): Workflow {
    return new Workflow(props);
  }

  public get workflowId(): WorkflowId {
    return this._workflowId;
  }

  public get name(): WorkflowName {
    return this._name;
  }

  public get description(): string | undefined {
    return this._description;
  }

  public rename(name: WorkflowName): void {
    this._name = name;
  }

  public changeDescription(description?: string): void {
    this._description = description;
  }
}