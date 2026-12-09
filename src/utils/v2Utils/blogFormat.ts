// Date formatting for blog posts. Event times live in eventFormat.ts.

export const fmtPostDate = (iso: string | null | undefined) =>
  iso ? new Date(iso).toLocaleDateString(undefined, { day: "numeric", month: "long", year: "numeric" }) : "";
