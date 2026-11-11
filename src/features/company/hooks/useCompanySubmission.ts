import { useState } from 'react';
import { useNavigate, useParams } from 'react-router';

import { Routes } from '@/constants/routes';
import { submissionTypeSchema } from '@/contract';
import { useSubmission } from '@/features/submissions';

import { companyCopy } from '../copy';
import type { ProductValues } from '../schemas';
import {
  EMPTY_PRODUCT,
  changesFrom,
  drugToProductForm,
  payloadToProductForm,
} from '../utils';

const SubmissionType = submissionTypeSchema.enum;

/**
 * One of the company's submissions: withdraw it, or, when RxDictate asked for
 * changes, correct it and send it again. A product's details are corrected in
 * the form; anything else is sent again as it stands.
 */
export function useCompanySubmission() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const submission = useSubmission(id);
  const [isCorrecting, setIsCorrecting] = useState(false);
  const view = submission.view;
  const isNewProduct = view?.type === SubmissionType['drug.create'];
  const isChange = view?.type === SubmissionType['drug.update'];
  const live = submission.current
    ? drugToProductForm(submission.current)
    : EMPTY_PRODUCT;

  return {
    submission,
    back: () => navigate(Routes.companySubmissions),
    /** A product's details are corrected in the form before going again. */
    canCorrect: submission.canResubmit && (isNewProduct || isChange),
    canSendAgain: submission.canResubmit && !isNewProduct && !isChange,
    correctLabel: companyCopy.submissions.resubmit,
    isCorrecting,
    openCorrect: () => setIsCorrecting(true),
    closeCorrect: () => setIsCorrecting(false),
    initial: view ? payloadToProductForm(view.payload, live) : EMPTY_PRODUCT,
    withRegistrationNo: isNewProduct,
    /** A new product goes whole; a change sends only what differs from what's live. */
    sendCorrection: async (values: ProductValues) => {
      const payload = isNewProduct ? values : changesFrom(live, values);
      if (payload) await submission.resubmit(payload);
    },
  };
}
