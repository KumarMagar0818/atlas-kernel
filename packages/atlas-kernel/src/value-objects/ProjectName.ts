import { ValueObject } from "./ValueObject.js";

interface ProjectNameProps {
  value: string;
}

export class ProjectName extends ValueObject<ProjectNameProps> {

  private static readonly MIN_LENGTH = 3;
  private static readonly MAX_LENGTH = 100;

  private constructor(props: ProjectNameProps) {
    super(props);
  }

  public static create(value: string): ProjectName {
    const trimmed = value.trim();

    if (trimmed.length < ProjectName.MIN_LENGTH) {
      throw new Error(
        `Project name must contain at least ${ProjectName.MIN_LENGTH} characters.`
      );
    }

    if (trimmed.length > ProjectName.MAX_LENGTH) {
      throw new Error(
        `Project name cannot exceed ${ProjectName.MAX_LENGTH} characters.`
      );
    }

    return new ProjectName({
      value: trimmed,
    });
  }

  public get value(): string {
    return this.props.value;
  }

  public toString(): string {
    return this.value;
  }
}