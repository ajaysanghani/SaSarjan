/** A mailto link with a subject and, if given, one line to fill in for each detail. */
export function mailLink(email: string, subject?: string, details: string[] = []): string {
  const params = [
    subject && `subject=${encodeURIComponent(subject)}`,
    details.length > 0 && `body=${encodeURIComponent(details.map((d) => `${d}: `).join("\r\n"))}`,
  ].filter(Boolean);
  return `mailto:${email}${params.length ? `?${params.join("&")}` : ""}`;
}
