export function readGrade(text: string): number | undefined {
  if (text.trim() === "") {
    return undefined;
  }
  const n = Number(text.replace(",", "."));
  return n >= 0 && n <= 10 ? n : undefined;
}
