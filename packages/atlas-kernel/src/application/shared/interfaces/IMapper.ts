/**
 * Converts one object model into another.
 *
 * Example:
 * Domain Entity <-> DTO
 */
export interface IMapper<TDomain, TDto> {

  toDTO(domain: TDomain): TDto;


}