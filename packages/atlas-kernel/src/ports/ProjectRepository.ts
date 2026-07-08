import { Repository } from "./Repository.js";
import { AtlasProject } from "../domain/project/AtlasProject.js";
import { ProjectId } from "../domain/project/ProjectId.js";

export interface ProjectRepository
  extends Repository<AtlasProject, ProjectId> {}