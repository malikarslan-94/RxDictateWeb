import { useState } from 'react';

import type { CompanyProductView } from '@/contract';
import { drugStatusSchema } from '@/contract';
import { useDebounce } from '@/hooks/useDebounce';
import { messageFor, toApiError } from '@/lib/api';

import {
  useCreateProductMutation,
  useDiscontinueProductMutation,
  useListProductsQuery,
  useUpdateProductMutation,
} from '../api';
import { PRODUCTS_PAGE_SIZE, PRODUCT_SEARCH_DEBOUNCE_MS } from '../constants';
import { companyCopy } from '../copy';
import type { ProductValues } from '../schemas';
import { changesFrom, EMPTY_PRODUCT, toProductForm } from '../utils';

const copy = companyCopy.products;

type ProductDialog =
  | { kind: 'add' }
  | { kind: 'claim' }
  | { kind: 'edit'; product: CompanyProductView }
  | { kind: 'discontinue'; product: CompanyProductView };

/** A company's live products: search, page, and send a new one, a change or a discontinuation. */
export function useProducts() {
  const [text, setText] = useState('');
  const [page, setPage] = useState(1);
  const [dialog, setDialog] = useState<ProductDialog | null>(null);
  const q = useDebounce(text.trim(), PRODUCT_SEARCH_DEBOUNCE_MS);
  const list = useListProductsQuery({ q, page, limit: PRODUCTS_PAGE_SIZE });
  const [createProduct] = useCreateProductMutation();
  const [updateProduct] = useUpdateProductMutation();
  const [discontinue, discontinuing] = useDiscontinueProductMutation();
  const total = list.data?.total ?? 0;
  const start = (page - 1) * PRODUCTS_PAGE_SIZE;
  const close = () => setDialog(null);

  return {
    text,
    setText: (next: string) => {
      setText(next);
      setPage(1);
    },
    rows: (list.data?.items ?? []).map((product) => ({
      id: product.id,
      title: [product.brand, product.strength].filter(Boolean).join(' '),
      composition: product.composition,
      registrationNo: product.registrationNo ?? '',
      pack: product.pack,
      status:
        copy.status[
          product.status === drugStatusSchema.enum.discontinued
            ? 'discontinued'
            : 'active'
        ],
      isLive: product.status === drugStatusSchema.enum.active,
      review: product.latestSubmission,
      product,
    })),
    isLoading: list.isLoading,
    error: list.error ? messageFor(toApiError(list.error)) : undefined,
    retry: list.refetch,
    emptyText: q ? copy.noMatch : copy.empty,
    showing:
      total > 0
        ? copy.showing(
            start + 1,
            Math.min(start + PRODUCTS_PAGE_SIZE, total),
            total,
          )
        : '',
    canGoBack: page > 1,
    canGoOn: start + PRODUCTS_PAGE_SIZE < total,
    previous: () => setPage((current) => current - 1),
    next: () => setPage((current) => current + 1),

    dialog,
    openAdd: () => setDialog({ kind: 'add' }),
    openClaim: () => setDialog({ kind: 'claim' }),
    openEdit: (product: CompanyProductView) =>
      setDialog({ kind: 'edit', product }),
    askDiscontinue: (product: CompanyProductView) =>
      setDialog({ kind: 'discontinue', product }),
    close,
    newProduct: EMPTY_PRODUCT,
    sendNew: (values: ProductValues) => createProduct(values).unwrap(),
    productForm: toProductForm,
    /** Only what changed goes; with nothing changed, nothing is sent. */
    sendChange: async (product: CompanyProductView, values: ProductValues) => {
      const body = changesFrom(toProductForm(product), values);
      if (body) await updateProduct({ id: product.id, body }).unwrap();
    },
    discontinue: async (product: CompanyProductView) => {
      const result = await discontinue(product.id);
      if (!result.error) close();
    },
    isDiscontinuing: discontinuing.isLoading,
  };
}
