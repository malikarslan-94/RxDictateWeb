import type { LocationView } from '@/contract';
import {
  samplePrintout,
  scheduleLine,
  toLocationForm,
  useGetMeQuery,
  useGetPracticeQuery,
} from '@/features/clinic';
import type { Printout } from '@/types/printout';

/** The doctor's part of the header, as it's being typed in Profile. */
export type SampleDoctor = {
  doctorName: string;
  qualifications: string;
  speciality: string;
  pmdcNo: string;
};

/**
 * A made-up prescription under one location's real header. With `doctor`,
 * the header shows those details instead of the saved ones.
 */
export function useSamplePrintout(
  location: LocationView | undefined,
  doctor?: SampleDoctor,
): Printout | null {
  const me = useGetMeQuery();
  const practice = useGetPracticeQuery();
  if (!location) return null;
  const { days, opensAt, closesAt } = toLocationForm(location);

  return samplePrintout({
    doctorName: doctor?.doctorName ?? me.data?.name ?? '',
    qualifications:
      doctor?.qualifications ?? practice.data?.qualifications.join(', ') ?? '',
    speciality: doctor?.speciality ?? practice.data?.speciality ?? '',
    pmdcNo: doctor?.pmdcNo ?? practice.data?.pmdcNo ?? '',
    clinicName: location.name,
    address: location.address,
    phone: location.phone,
    schedule:
      location.timings.length > 0 ? scheduleLine(days, opensAt, closesAt) : '',
  });
}
