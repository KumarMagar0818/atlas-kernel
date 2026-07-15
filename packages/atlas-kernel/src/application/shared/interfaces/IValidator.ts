/**
 * Validates application requests before execution.
 */
export interface IValidator<T> {
  validate(request: T): void;
}