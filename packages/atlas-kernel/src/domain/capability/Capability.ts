import { Entity } from "../../core/Entity.js";

import { WorkflowId } from "../workflow/WorkFlowId.js";

import { CapabilityId } from "./CapabilityId.js";
import { CapabilityName } from "./CapabilityName.js";
import { CapabilityProps } from "./CapabilityProps.js";

export class Capability extends Entity {

  // ==========================
  // State
  // ==========================

  private readonly _capabilityId: CapabilityId;

  private _name: CapabilityName;

  private _description?: string;

  private readonly _workflowIds: WorkflowId[];

  // ==========================
  // Construction
  // ==========================

  private constructor(props: CapabilityProps) {
    super(props.metadata);

    this._capabilityId = props.id;

    this._name = props.name;
    this._description = props.description;

    this._workflowIds = props.workflowIds ?? [];
  }

  public static create(props: CapabilityProps): Capability {
    return new Capability(props);
  }

  // ==========================
  // Getters
  // ==========================

  public get capabilityId(): CapabilityId {
    return this._capabilityId;
  }

  public get name(): CapabilityName {
    return this._name;
  }

  public get description(): string | undefined {
    return this._description;
  }

  public get workflowIds(): readonly WorkflowId[] {
    return this._workflowIds;
  }

  // ==========================
  // Business Behaviors
  // ==========================

  public rename(name: CapabilityName): void {
    this._name = name;
  }

  public changeDescription(description?: string): void {
    this._description = description;
  }

  public addWorkflow(id: WorkflowId): void {
    this._workflowIds.push(id);
  }

  public removeWorkflow(id: WorkflowId): void {
    const index = this._workflowIds.findIndex(
      workflowId => workflowId.equals(id)
    );

    if (index >= 0) {
      this._workflowIds.splice(index, 1);
    }
  }
}