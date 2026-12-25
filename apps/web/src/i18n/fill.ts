/** Puts values into the marked places of a text, such as "{count} sacks". */
export function fill(text: string, values: Record<string, string | number>) {
  return text.replace(/\{(\w+)\}/g, (_, name: string) => String(values[name]));
}
