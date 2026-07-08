import { AggregateRoot } from "../../core/AggregateRoot.js";
import { Industry } from "../../value-objects/Industry.js";
import { ProjectName } from "../../value-objects/ProjectName.js";
import { ProjectPurpose } from "../../value-objects/ProjectPurpose.js";
import { AtlasProjectProps } from "./AtlasProjectProps.js";
import { Capability } from "../capability/Capability.js";
import { ProjectId } from "./ProjectId.js";
export class AtlasProject extends AggregateRoot {
  private _name: ProjectName;
  private _purpose: ProjectPurpose;
  private _industry: Industry;
  private _capabilities: Capability[];
  private _projectId: ProjectId;
  private constructor(props: AtlasProjectProps) {
    super(props.metadata);

    this._name = props.name;
    this._purpose = props.purpose;
    this._industry = props.industry;
    this._projectId = props.id;

    this._capabilities = [];
  }

  public get projectId(): ProjectId {
    return this._projectId;
  }
  

  public static create(props: AtlasProjectProps): AtlasProject {
    return new AtlasProject(props);
  }

  public get name(): ProjectName {
    return this._name;
  }

  public get purpose(): ProjectPurpose {
    return this._purpose;
  }

  public get industry(): Industry {
    return this._industry;
  }

  public rename(name: ProjectName): void {
    this._name = name;
  }

  public changePurpose(purpose: ProjectPurpose): void {
    this._purpose = purpose;
  }

  public changeIndustry(industry: Industry): void {
    this._industry = industry;
  }
  public get capabilities(): readonly Capability[] {
  return this._capabilities;
  }
  public addCapability(capability: Capability): void {
  this._capabilities.push(capability);
  }
  public removeCapability(capabilityId: string): void {
  const index = this._capabilities.findIndex(
    capability => capability.id === capabilityId
  );

  if (index >= 0) {
    this._capabilities.splice(index, 1);
  }
}
}