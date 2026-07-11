import { Metadata } from "../../src/core/Metadata.js";
import { IndustryType } from "../../src/value-objects/IndustryType.js";
import { Industry } from "../../src/value-objects/Industry.js";
import { ProjectName } from "../../src/value-objects/ProjectName.js";
import { ProjectPurpose } from "../../src/value-objects/ProjectPurpose.js";
import { AtlasProject } from "../../src/domain/project/AtlasProject.js";
import { ProjectId } from "../../src/domain/project/ProjectId.js";

import { MetadataBuilder } from "./MetadataBuilder.js";

export class ProjectBuilder {

  private _id: ProjectId = new ProjectId();

  private _metadata: Metadata = MetadataBuilder.build();

  private _name: ProjectName =
    ProjectName.create("Atlas Project");

  private _purpose: ProjectPurpose =
    ProjectPurpose.create(
      "Build an AI-powered business platform."
    );

  private _industry: Industry =
    Industry.create(IndustryType.OTHER);

  private constructor() {}

  public static create(): ProjectBuilder {
    return new ProjectBuilder();
  }

  public withId(id: ProjectId): ProjectBuilder {
    this._id = id;
    return this;
  }

  public withMetadata(metadata: Metadata): ProjectBuilder {
    this._metadata = metadata;
    return this;
  }

  public withName(name: string): ProjectBuilder {
    this._name = ProjectName.create(name);
    return this;
  }

  public withPurpose(purpose: string): ProjectBuilder {
    this._purpose = ProjectPurpose.create(purpose);
    return this;
  }

  public withIndustry(industry: IndustryType): ProjectBuilder {
    this._industry = Industry.create(industry);
    return this;
  }

  public build(): AtlasProject {
    return AtlasProject.create({
      id: this._id,
      metadata: this._metadata,
      name: this._name,
      purpose: this._purpose,
      industry: this._industry
    });
  }

}