import { PageHeader } from '@/components';
import { CSV_ACCEPT } from '@/constants/files';
import { Banner, Button, Card, Icon, Table, TableHead, Td, Th, Tr } from '@/ui';
import { cx } from '@/utils/classes';

import { companyCopy } from '../copy';
import { useCsvUpload } from '../hooks/useCsvUpload';

const copy = companyCopy.upload;

/** Many products from one CSV: checked by the server first, then sent row by row. */
export function UploadProductsScreen() {
  const upload = useCsvUpload();

  return (
    <div className="flex flex-col gap-6 px-8 py-8">
      <PageHeader icon="upload" title={copy.title} meta={copy.meta} />
      <Card className="flex max-w-4xl flex-col gap-4">
        <p className="text-body text-ink-secondary">{copy.columns}</p>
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
          <Button
            label={copy.check}
            disabled={!upload.canCheck}
            loading={upload.isChecking}
            onClick={upload.check}
          />
        </div>
        {upload.error ? <Banner tone="danger">{upload.error}</Banner> : null}
        {upload.summary ? (
          <p className="text-body font-bold">{upload.summary}</p>
        ) : null}
        {upload.blocker ? (
          <Banner tone="warning">{upload.blocker}</Banner>
        ) : null}
        {upload.canSend ? (
          <div>
            <Button
              label={copy.send}
              loading={upload.isSending}
              onClick={upload.send}
            />
          </div>
        ) : null}
      </Card>
      {upload.rows.length > 0 ? (
        <Table>
          <TableHead>
            <Th>{copy.table.line}</Th>
            <Th>{copy.table.registrationNo}</Th>
            <Th>{copy.table.brand}</Th>
            <Th>{copy.table.outcome}</Th>
            <Th>{copy.table.problems}</Th>
          </TableHead>
          <tbody>
            {upload.rows.map((row) => (
              <Tr key={row.key}>
                <Td>{row.line}</Td>
                <Td>{row.registrationNo}</Td>
                <Td>{row.brand}</Td>
                <Td>{row.outcome}</Td>
                <Td className={cx(row.hasProblems && 'text-danger')}>
                  {row.problems}
                </Td>
              </Tr>
            ))}
          </tbody>
        </Table>
      ) : null}
    </div>
  );
}
