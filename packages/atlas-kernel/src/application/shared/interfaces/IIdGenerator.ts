/**
 * Generates unique identifiers for domain entities.
 *
 * The Atlas Kernel depends only on this abstraction.
 * The actual generation strategy (UUID, ULID, Snowflake, etc.)
 * is provided by the Application or Infrastructure layer.
 */
export interface IIdGenerator {
  generate(): string;
}