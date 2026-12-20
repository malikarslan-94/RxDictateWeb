/** "Dr. Ayesha Siddiqui" -> "Ayesha Siddiqui": a name without its title. */
function withoutTitle(fullName: string): string {
  return fullName.replace(/^Dr\.?\s*/i, '').trim();
}

/** "Imran Qureshi" -> "IQ", "Dr. Ayesha Khan" -> "AK". */
export function initialsOf(name: string): string {
  return withoutTitle(name)
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();
}

/** "Dr. Ayesha Siddiqui" -> "Ayesha". Empty when there is no name. */
export function firstName(fullName: string): string {
  return withoutTitle(fullName).split(/\s+/)[0] ?? '';
}

/** "MBBS, FCPS (Medicine)" -> ["MBBS", "FCPS (Medicine)"]. */
export function splitList(text: string): string[] {
  return text
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
}

/** "Dr. Ayesha Siddiqui" -> "A. Siddiqui", the typed signature on a printout. */
export function signatureName(fullName: string): string {
  const parts = withoutTitle(fullName).split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '';
  if (parts.length === 1) return parts[0];
  return `${parts[0][0]}. ${parts[parts.length - 1]}`;
}

/** Adds "Dr." unless the name already has it. */
export function doctorTitle(fullName: string): string {
  const name = fullName.trim();
  return !name || /^Dr\.?\s/i.test(name) ? name : `Dr. ${name}`;
}

/** Characters Windows or macOS refuse in a file's name. */
const UNSAFE_IN_FILE_NAME = /[\\/:*?"<>|]/g;

/** `name` as a file's name: the refused characters dropped, spaces tidied. */
export function fileSafeName(name: string): string {
  return name.replace(UNSAFE_IN_FILE_NAME, '').replace(/\s+/g, ' ').trim();
}

/** 1450 -> "1,450". */
export function formatCount(count: number): string {
  return count.toLocaleString('en-US');
}
