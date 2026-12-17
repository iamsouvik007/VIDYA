import { QUICK_CHECKS_U01_U03 } from './data/quickChecks-u01-u03';
import { QUICK_CHECKS_U04_U06 } from './data/quickChecks-u04-u06';
import type { InlineQuickCheckItem } from './types';

export const ALL_OS_QUICK_CHECKS: Record<string, InlineQuickCheckItem> = {
  ...QUICK_CHECKS_U01_U03,
  ...QUICK_CHECKS_U04_U06,
};

export function findQuickCheckById(id: string): InlineQuickCheckItem | undefined {
  return ALL_OS_QUICK_CHECKS[id];
}
