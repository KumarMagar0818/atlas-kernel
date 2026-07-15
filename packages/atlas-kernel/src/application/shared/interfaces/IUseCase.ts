/**
 * Represents an executable application use case.
 *
 * TRequest  - Command or Query
 * TResponse - Result DTO
 */
export interface IUseCase<TRequest, TResponse> {
  execute(request: TRequest): Promise<TResponse>;
}