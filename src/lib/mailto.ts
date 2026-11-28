/** A mailto: link with a subject and a body template of "Field:" lines for the sender to fill in. */
export function mailtoTemplate(to: string, subject: string, fields: string[]): string {
  const body = fields.map((f) => `${f}: `).join("\r\n");
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
