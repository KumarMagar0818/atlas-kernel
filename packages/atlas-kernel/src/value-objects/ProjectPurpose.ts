import { ValueObject } from "./ValueObject.js";

interface ProjectPurposeProps {
  value: string;
}

export class ProjectPurpose extends ValueObject<ProjectPurposeProps> {
  private constructor(props: ProjectPurposeProps) {
    super(props);
  }

  public static create(value: string): ProjectPurpose {
    const trimmed = value.trim();

    if (trimmed.length < 10) {
      throw new Error(
        "Project purpose must contain at least 10 characters."
      );
    }

    if (trimmed.length > 500) {
      throw new Error(
        "Project purpose cannot exceed 500 characters."
      );
    }

    return new ProjectPurpose({
      value: trimmed,
    });
  }

  public get value(): string {
    return this.props.value;
  }
}