export abstract class ValueObject<T> {
  protected readonly props: Readonly<T>;

  protected constructor(props: T) {
    this.props = Object.freeze({ ...props });
  }

  /**
   * Structural equality.
   */
  public equals(other?: ValueObject<T>): boolean {
    if (!other) {
      return false;
    }

    return JSON.stringify(this.props) === JSON.stringify(other.props);
  }

  /**
   * Returns an immutable representation of the value object.
   */
  public toJSON(): Readonly<T> {
    return this.props;
  }
}