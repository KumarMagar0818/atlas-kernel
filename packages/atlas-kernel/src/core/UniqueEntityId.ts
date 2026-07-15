

export class UniqueEntityId {
  private readonly value: string;

  constructor(value: string) {
    this.value = value;
  }

  public toString(): string {
    return this.value;
  }

  public equals(other: UniqueEntityId): boolean {
    return this.value === other.value;
  }
}