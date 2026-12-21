import { PageHeader, Pager, StateMessage } from '@/components';
import { Button, Dialog, Icon, SearchInput, Table, TableHead, Th } from '@/ui';

import { ClaimDialog } from '../components/ClaimDialog';
import { ProductFormDialog } from '../components/ProductFormDialog';
import { ProductRow } from '../components/ProductRow';
import { companyCopy } from '../copy';
import { useProducts } from '../hooks/useProducts';

const copy = companyCopy;

/** A company's products in the catalog, and sending new ones and changes. */
export function ProductsScreen() {
  const page = useProducts();
  const dialog = page.dialog;

  return (
    <div className="flex flex-col gap-6 page-pad">
      <PageHeader
        icon="pill"
        title={copy.products.title}
        meta={copy.products.meta}
        actions={
          <>
            <Button
              label={copy.products.claim}
              variant="secondary"
              onClick={page.openClaim}
            />
            <Button
              label={copy.products.add}
              icon={<Icon name="plus" className="size-4" />}
              onClick={page.openAdd}
            />
          </>
        }
      />
      <SearchInput
        value={page.text}
        onChange={(event) => page.setText(event.target.value)}
        placeholder={copy.products.search}
        aria-label={copy.products.search}
        containerClassName="w-full sm:w-80"
      />
      {page.rows.length > 0 ? (
        <Table>
          <TableHead>
            <Th>{copy.products.columns.product}</Th>
            <Th>{copy.products.columns.registrationNo}</Th>
            <Th>{copy.products.columns.pack}</Th>
            <Th>{copy.products.columns.status}</Th>
            <Th>{copy.products.columns.review}</Th>
            <Th />
          </TableHead>
          <tbody>
            {page.rows.map((row) => (
              <ProductRow
                key={row.id}
                row={row}
                onEdit={() => page.openEdit(row.product)}
                onDiscontinue={() => page.askDiscontinue(row.product)}
              />
            ))}
          </tbody>
        </Table>
      ) : (
        <StateMessage
          isLoading={page.isLoading}
          error={page.error}
          onRetry={page.retry}
          empty={page.emptyText}
        />
      )}
      <Pager
        showing={page.showing}
        canGoBack={page.canGoBack}
        canGoOn={page.canGoOn}
        onPrevious={page.previous}
        onNext={page.next}
      />

      {dialog?.kind === 'add' ? (
        <ProductFormDialog
          title={copy.form.addTitle}
          initial={page.newProduct}
          withRegistrationNo
          onSend={page.sendNew}
          onClose={page.close}
        />
      ) : null}
      {dialog?.kind === 'edit' ? (
        <ProductFormDialog
          title={copy.form.editTitle}
          initial={page.productForm(dialog.product)}
          withRegistrationNo={false}
          onSend={(values) => page.sendChange(dialog.product, values)}
          onClose={page.close}
        />
      ) : null}
      {dialog?.kind === 'claim' ? <ClaimDialog onClose={page.close} /> : null}
      {dialog?.kind === 'discontinue' ? (
        <Dialog
          title={copy.discontinueDialog.title(dialog.product.brand)}
          description={copy.discontinueDialog.body}
          onClose={page.close}
          actions={
            <>
              <Button
                label={copy.discontinueDialog.keep}
                variant="secondary"
                onClick={page.close}
              />
              <Button
                label={copy.discontinueDialog.confirm}
                variant="destructive"
                loading={page.isDiscontinuing}
                onClick={() => page.discontinue(dialog.product)}
              />
            </>
          }
        />
      ) : null}
    </div>
  );
}
