export function FormateEnum(str: string): string {
  const result = str.replace(/_/g, " ");
  return result.charAt(0).toUpperCase() + result.slice(1);
}
