export const ADULT = 18;

/**
 * Checks a date of birth by the exact day, not only by the year.
 * @returns {"adult" | "young" | "invalid"}
 */
export function checkAge(day, month, year, today = new Date()) {
  const [d, m, y] = [day, month, year].map(Number);
  const birth = new Date(y, m - 1, d);
  // A date like 31 February turns into another day, so compare the parts
  const real = birth.getFullYear() === y && birth.getMonth() === m - 1 && birth.getDate() === d;
  if (!real || y < 1900 || birth > today) return "invalid";
  return new Date(y + ADULT, m - 1, d) <= today ? "adult" : "young";
}
