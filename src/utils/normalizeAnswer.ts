const punctuationPattern = /[、。，．・!！?？]/g;

export function normalizeAnswer(input: string): string {
  return input
    .trim()
    .normalize("NFKC")
    .toLowerCase()
    .replace(/\s+/g, "")
    .replace(punctuationPattern, "");
}

export function matchesAnswer(input: string, acceptedAnswers: string[]): boolean {
  const normalized = normalizeAnswer(input);
  return acceptedAnswers.some((answer) => normalizeAnswer(answer) === normalized);
}
