export abstract class ValueObject<T> {
  protected readonly props: Readonly<T>;

  protected constructor(props: T) {
    // Structural deep/shallow freeze protection on instantiation
    this.props = Object.freeze({ ...props });
  }

  /**
   * Performs structural equality check rather than referential equality.
   */
  public equals(other?: ValueObject<T>): boolean {
    if (other === null || other === undefined) {
      return false;
    }

    if (other.props === undefined) {
      return false;
    }

    return JSON.stringify(this.props) === JSON.stringify(other.props);
  }
}