/**
 * Joins conditional class names while filtering out falsy values.
 */
export function cn(
  ...inputs: Array<string | number | boolean | null | undefined>
): string {
  return inputs.filter((value) => typeof value === "string" && value.length > 0).join(" ");
}
