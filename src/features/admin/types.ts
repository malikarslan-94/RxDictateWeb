/** One row of the national list, ready to draw. */
export type CatalogRow = {
  id: string;
  /** Brand and strength: "Panadol 500mg". */
  title: string;
  composition: string;
  form: string;
  company: string;
  registrationNo: string;
  source: string;
  status: string;
  isActive: boolean;
};
