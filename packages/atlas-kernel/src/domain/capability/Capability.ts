import { Entity } from "../../core/Entity.js";
import { CapabilityName } from "./CapabilityName.js";
import { CapabilityProps } from "./CapabilityProps.js";

export class Capability extends Entity {

  // ==========================
  // State
  // ==========================

  private _name: CapabilityName;
  private _description?: string;

  // ==========================
  // Construction
  // ==========================

  private constructor(props: CapabilityProps) {
    super(props.metadata);

    this._name = props.name;
    this._description = props.description;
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

  // ==========================
  // Business Behaviors
  // ==========================

  public rename(name: CapabilityName): void {
    this._name = name;
  }

  public changeDescription(description?: string): void {
    this._description = description;
  }
}