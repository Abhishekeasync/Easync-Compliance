const formulaStart = new Set(["=", "+", "-", "@", "\t", "\r"]);

export function sanitizeCell(value: string) {
  if (value.length === 0) return value;
  return formulaStart.has(value[0] ?? "") ? `'${value}` : value;
}
