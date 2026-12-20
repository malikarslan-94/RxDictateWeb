import { CSV_ACCEPT } from '@/constants/files';
import {
  Banner,
  Button,
  Dialog,
  Icon,
  Table,
  TableHead,
  Td,
  Th,
  Tr,
} from '@/ui';

import { medicinesCopy } from '../copy';
import { useMedicinesUpload } from '../hooks/useMedicinesUpload';

const copy = medicinesCopy.upload;

export type UploadMedicinesDialogProps = {
  onClose: () => void;
};

/** The clinic's medicines from a CSV: checked first, the good lines added, the rest listed with what to fix. */
export function UploadMedicinesDialog({ onClose }: UploadMedicinesDialogProps) {
  const upload = useMedicinesUpload();

  return (
    <Dialog
      title={copy.title}
      description={copy.description}
      width="wide"
      onClose={onClose}
      actions={
        <>
          <Button
            label={upload.closeLabel}
            variant="secondary"
            onClick={onClose}
          />
          {upload.canCheck ? (
            <Button
              label={copy.check}
              loading={upload.isChecking}
              onClick={upload.check}
            />
          ) : null}
          {upload.canAdd ? (
            <Button
              label={upload.addLabel}
              loading={upload.isAdding}
              onClick={upload.add}
            />
          ) : null}
        </>
      }
    >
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
      {upload.error ? <Banner tone="danger">{upload.error}</Banner> : null}
      {upload.countsLine ? (
        <p className="text-body font-bold">{upload.countsLine}</p>
      ) : null}
      {upload.nothingToAdd ? (
        <Banner tone="warning">{upload.nothingToAdd}</Banner>
      ) : null}
      {upload.skipped.length > 0 ? (
        <section className="flex flex-col gap-3">
          <h3 className="text-section">{upload.skippedTitle}</h3>
          <Table>
            <TableHead>
              <Th>{copy.table.line}</Th>
              <Th>{copy.table.medicine}</Th>
              <Th>{copy.table.problem}</Th>
            </TableHead>
            <tbody>
              {upload.skipped.map((row) => (
                <Tr key={row.line}>
                  <Td className="align-top">{row.line}</Td>
                  <Td className="align-top font-bold">{row.medicine}</Td>
                  <Td>
                    {row.problems.map((problem) => (
                      <p key={problem}>{problem}</p>
                    ))}
                  </Td>
                </Tr>
              ))}
            </tbody>
          </Table>
        </section>
      ) : null}
    </Dialog>
  );
}
