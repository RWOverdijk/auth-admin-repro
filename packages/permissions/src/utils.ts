const base = ["create", "read", "update", "delete"] as const;

/**
 * Create an array of statements with at least the basic CRUD operations. You can also pass in extra statements to be added to the array.
 *
 * @example
 * ```ts
 * const statements = {
 *   // Create, read, update and delete
 *   tours: crud(),
 * }
 * ```
 *
 * @example
 * ```ts
 * const statements = {
 *   // Create, read, update, delete, publish and unpublish
 *   tours: crud(["publish", "unpublish"]),
 * }
 * ```
 */
export function crud(): typeof base;
export function crud<const TExtra extends readonly string[]>(extras: TExtra): readonly [...typeof base, ...TExtra];
export function crud(extras?: readonly string[]) {
  return [...base, ...(extras ?? [])] as const;
}
