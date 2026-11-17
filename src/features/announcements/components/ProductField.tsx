import { FieldError } from '@/components';
import { SearchInput, Spinner, TextLink } from '@/ui';

import { announcementsCopy } from '../copy';
import type { ProductPicker } from '../hooks/useProductPicker';
import { PickList } from './PickList';

const copy = announcementsCopy.editor;

export type ProductFieldProps = { product: ProductPicker };

/** A product's medicine: the one chosen, or a search of the sponsor's own. */
export function ProductField({ product }: ProductFieldProps) {
  return (
    <div>
      <p className="mb-2 text-label">{copy.product}</p>
      {product.chosen ? (
        <div className="flex min-h-control items-center gap-3 rounded-control border border-border bg-surface px-4 py-2">
          <div className="min-w-0 flex-1">
            <p className="truncate text-body font-bold">
              {product.chosen.name}
            </p>
            {product.chosen.detail ? (
              <p className="truncate text-meta text-ink-secondary">
                {product.chosen.detail}
              </p>
            ) : null}
          </div>
          <TextLink label={copy.changeProduct} onClick={product.change} />
        </div>
      ) : product.needsSponsor ? (
        <p className="text-meta text-ink-secondary">{copy.sponsorFirst}</p>
      ) : (
        <>
          <SearchInput
            ref={product.inputRef}
            value={product.text}
            onChange={(event) => product.setText(event.target.value)}
            onBlur={product.onBlur}
            placeholder={product.placeholder}
            aria-label={copy.product}
            aria-invalid={product.error ? true : undefined}
          />
          {product.isSearching ? (
            <div className="flex justify-center py-3 text-primary">
              <Spinner className="size-4" />
            </div>
          ) : null}
          <PickList rows={product.rows} />
          {product.emptyText ? (
            <p className="mt-2 text-meta text-ink-secondary">
              {product.emptyText}
            </p>
          ) : null}
        </>
      )}
      <FieldError message={product.error} />
    </div>
  );
}
