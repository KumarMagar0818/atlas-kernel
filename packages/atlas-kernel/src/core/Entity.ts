import { Metadata } from "./Metadata.js"; 
import { ObjectStatus } from "./ObjectStatus.js";

export abstract class Entity {
  public readonly id: string;
  public status: ObjectStatus;  
  public version: number;

  public createdAt: Date;
  public updatedAt: Date;

  public createdBy: string;
  public updatedBy: string;

  protected constructor(metadata: Metadata) {
    this.id = metadata.id;
    this.status = metadata.status;
    this.version = metadata.version;

    this.createdAt = metadata.createdAt;
    this.updatedAt = metadata.updatedAt;

    this.createdBy = metadata.createdBy;
    this.updatedBy = metadata.updatedBy;
  }
}