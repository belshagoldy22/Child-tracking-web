/**
 * Generates birth certificate number: BC-{year}-{childId}
 * - BC: static prefix
 * - year: from dateOfBirth or current year
 * - childId: zero-padded to 4 digits (e.g. 6 → 0006, 5567 → 5567)
 */
export function getBirthCertificateNumber(childId, dateOfBirth) {
  const year = dateOfBirth
    ? new Date(dateOfBirth).getFullYear()
    : new Date().getFullYear();
  const idPart = String(childId ?? "").padStart(4, "0");
  return `BC-${year}-${idPart}`;
}
