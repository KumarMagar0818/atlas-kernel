import { ValueObject } from "./ValueObject.js";

interface ProjectNameProps {
  value: string;
}

export class ProjectName extends ValueObject<ProjectNameProps> {
  private constructor(props: ProjectNameProps) {
    super(props);
  }

  public static create(value: string): ProjectName {
    const trimmed = value.trim();

    if (trimmed.length < 3) {
      throw new Error("Project name must contain at least 3 characters.");
    }

    if (trimmed.length > 100) {
      throw new Error("Project name cannot exceed 100 characters.");
    }

    return new ProjectName({
      value: trimmed,
    });
  }

  public get value(): string {
    return this.props.value;
  }
}