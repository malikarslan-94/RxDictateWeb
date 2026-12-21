import { commonCopy } from '@/constants/copy';
import type { DosePattern } from '@/contract';

/** {m:1,a:0,n:1} -> "1+0+1"; {sos} -> "SOS". */
export function formatDosePattern(pattern: DosePattern): string {
  if ('sos' in pattern) return commonCopy.sos;
  return `${pattern.m}+${pattern.a}+${pattern.n}`;
}
