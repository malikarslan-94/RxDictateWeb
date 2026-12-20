import { PageHeader } from '@/components';
import { CSV_ACCEPT } from '@/constants/files';
import {
  Banner,
  Button,
  Card,
  Checkbox,
  Icon,
  Table,
  TableHead,
  Td,
  Th,
  Tr,
} from '@/ui';

import { adminCopy } from '../copy';
import { useCatalogImport } from '../hooks/useCatalogImport';

const copy = adminCopy.catalogImport;

/** DRAP's register into the national list: checked by the server first, then loaded. */
export function CatalogImportScreen() {
  const upload = useCatalogImport();

  return (
    <div className="flex flex-col gap-6 px-8 py-8">
      <PageHeader
        icon="upload"
        title={copy.title}
        meta={copy.meta}
        actions={
          <Button
            label={copy.back}
            variant="secondary"
            icon={<Icon name="chevronLeft" className="size-4" />}
            onClick={upload.back}
          />
        }
      />
      <Card className="flex max-w-4xl flex-col gap-4">
        <p className="text-body text-ink-secondary">{upload.columns}</p>
        <input
          ref={upload.inputRef}
          type="file"
          accept={CSV_ACCEPT}
          className="sr-only"
          tabIndex={-1}
          onChange={upload.onFile}
        />
        <div className="flex flex-wrap items-center gap-3">
          <Button
            label={upload.pickLabel}
            variant="secondary"
            icon={<Icon name="upload" className="size-4" />}
            onClick={upload.pick}
          />
          {upload.fileName ? (
            <p className="text-body font-bold">{upload.fileName}</p>
          ) : null}
        </div>
        <Checkbox
          label={copy.discontinue}
          hint={copy.discontinueHint}
          checked={upload.discontinueMissing}
          onChange={upload.setDiscontinueMissing}
        />
        <div>
          <Button
            label={copy.check}
            disabled={!upload.canCheck}
            loading={upload.isChecking}
            onClick={upload.check}
          />
        </div>
        {upload.error ? <Banner tone="danger">{upload.error}</Banner> : null}
        {upload.countsLine ? (
          <p className="text-body font-bold">{upload.countsLine}</p>
        ) : null}
        {upload.warning ? (
          <Banner tone="warning">{upload.warning}</Banner>
        ) : null}
        {upload.blocker ? (
          <Banner tone="warning">{upload.blocker}</Banner>
        ) : null}
        {upload.canLoad ? (
          <div>
            <Button
              label={copy.load}
              loading={upload.isLoading}
              onClick={upload.load}
            />
          </div>
        ) : null}
      </Card>
      {upload.skippedLines.length > 0 ? (
        <section className="flex flex-col gap-3">
          <h2 className="text-section">{copy.skipped}</h2>
          <Table>
            <TableHead>
              <Th>{copy.table.line}</Th>
              <Th>{copy.table.registrationNo}</Th>
              <Th>{copy.table.reason}</Th>
            </TableHead>
            <tbody>
              {upload.skippedLines.map((row) => (
                <Tr key={row.key}>
                  <Td>{row.line}</Td>
                  <Td>{row.registrationNo}</Td>
                  <Td>{row.reason}</Td>
                </Tr>
              ))}
            </tbody>
          </Table>
        </section>
      ) : null}
    </div>
  );
}
