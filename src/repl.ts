export function cleanInput(text: string): string[] {
  const trimmed = text.trim().toLowerCase();
  if (trimmed === "") {
    return [];
  }
  return trimmed.split(/\s+/);
}