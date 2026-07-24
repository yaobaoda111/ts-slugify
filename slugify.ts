/** Turn any string into a clean URL slug. Zero dependencies. */
export function slugify(text: string): string {
  return text
    .normalize("NFKD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .toLowerCase();
}
