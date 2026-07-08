import { Entity } from "../../core/Entity.js";
import { Workflow } from "../workflow/Workflow.js";
import { CapabilityName } from "./CapabilityName.js";
import { CapabilityProps } from "./CapabilityProps.js";

export class Capability extends Entity {

  // ==========================
  // State
  // ==========================

  private _name: CapabilityName;
  private _description?: string;

  private readonly _workflows: Workflow[];

  // ==========================
  // Construction
  // ==========================

  private constructor(props: CapabilityProps) {
    super(props.metadata);

    this._name = props.name;
    this._description = props.description;

    this._workflows = props.workflows ?? [];
  }

  public static create(props: CapabilityProps): Capability {
    return new Capability(props);
  }

  // ==========================
  // Getters
  // ==========================

  public get name(): CapabilityName {
    return this._name;
  }

  public get description(): string | undefined {
    return this._description;
  }

  public get workflows(): readonly Workflow[] {
    return this._workflows;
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

  public addWorkflow(workflow: Workflow): void {
    const exists = this._workflows.some(
      w => w.workflowId.toString() === workflow.workflowId.toString()
    );

    if (exists) {
      throw new Error("Workflow already exists in this Capability.");
    }

    this._workflows.push(workflow);
  }

  public removeWorkflow(workflow: Workflow): void {
    const index = this._workflows.findIndex(
      w => w.workflowId.toString() === workflow.workflowId.toString()
    );

    if (index >= 0) {
      this._workflows.splice(index, 1);
    }
  }
}