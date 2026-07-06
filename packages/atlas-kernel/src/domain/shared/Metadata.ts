import { ObjectStatus } from "../../core/ObjectStatus.js";

export interface Metadata {
  id: string;

  status: ObjectStatus;

  version: number;

  createdAt: Date;
  updatedAt: Date;

  createdBy: string;
  updatedBy: string;
}