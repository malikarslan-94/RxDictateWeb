import { Placement } from '../constants';
import { useAnnouncementSlot } from './useAnnouncementSlot';

/** The bell's Updates, counted as shown only while they're on screen. */
export function useUpdates(isDrawn: boolean) {
  return useAnnouncementSlot(Placement['inbox.updates'], isDrawn);
}
