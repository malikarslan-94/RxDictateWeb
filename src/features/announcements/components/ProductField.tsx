import { FieldError } from '@/components';
import { SearchInput, Spinner, TextLink } from '@/ui';

import { announcementsCopy } from '../copy';
import type { ProductPicker } from '../hooks/useProductPicker';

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
            placeholder={copy.productSearch}
            aria-label={copy.product}
            aria-invalid={product.error ? true : undefined}
          />
          {product.isSearching ? (
            <div className="flex justify-center py-3 text-primary">
              <Spinner className="size-4" />
            </div>
          ) : null}
          {product.rows.length > 0 ? (
            <ul className="relative mt-2 flex max-h-60 flex-col overflow-y-auto rounded-card border border-border">
              {product.rows.map((row) => (
                <li key={row.id}>
                  <button
                    type="button"
                    onClick={row.choose}
                    className="flex w-full flex-col px-4 py-2 text-left hover:bg-primary-tint"
                  >
                    <span className="block truncate text-body font-bold">
                      {row.name}
                    </span>
                    {row.detail ? (
                      <span className="block truncate text-meta text-ink-secondary">
                        {row.detail}
                      </span>
                    ) : null}
                  </button>
                </li>
              ))}
            </ul>
          ) : null}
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
