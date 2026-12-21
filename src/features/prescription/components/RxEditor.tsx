import type { PrescriptionSections } from '@/contract';
import { Card } from '@/ui';
import { cx } from '@/utils/classes';

import { EditorSection } from '../constants';
import { rxCopy } from '../copy';
import type { RxEditor as Editor } from '../hooks/useRxEditor';
import { FollowUpSection } from './FollowUpSection';
import { MedicinesSection } from './MedicinesSection';
import { TextSection } from './TextSection';

const copy = rxCopy.editor;

export type RxEditorProps = {
  sections: PrescriptionSections;
  allergies: readonly string[];
  editor: Editor;
  isEditable: boolean;
  highlightSpanIds: readonly string[];
  newSpanIds: readonly string[];
  /** Null for a template: no complaints, and no follow-up date. */
  followUpFrom: Date | null;
};

/**
 * The prescription itself, a card per section: complaints and diagnosis side
 * by side, the medicines across, then tests beside the follow-up, the diet,
 * and advice. A template (no follow-up date to count from) leaves out the
 * complaints, which belong to one patient.
 */
export function RxEditor({
  sections,
  allergies,
  editor,
  isEditable,
  highlightSpanIds,
  newSpanIds,
  followUpFrom,
}: RxEditorProps) {
  const text = (section: EditorSection) => (
    <TextSection
      title={copy.sections[section]}
      items={sections[section]}
      addLabel={copy.add[section]}
      onAdd={isEditable ? (line) => editor.addText(section, line) : undefined}
      onUpdate={
        isEditable
          ? (item, line) => editor.updateText(section, item, line)
          : undefined
      }
      onRemove={
        isEditable ? (item) => editor.removeText(section, item) : undefined
      }
      highlightSpanIds={highlightSpanIds}
      newSpanIds={newSpanIds}
    />
  );

  const hasComplaints = followUpFrom !== null;
  return (
    <div className="flex flex-col gap-5">
      <div className={cx('grid gap-5', hasComplaints && 'sm:grid-cols-2')}>
        {hasComplaints ? <Card>{text(EditorSection.complaints)}</Card> : null}
        <Card>{text(EditorSection.diagnosis)}</Card>
      </div>
      <Card>
        <MedicinesSection
          medicines={sections.medicines}
          allergies={allergies}
          editor={editor}
          isEditable={isEditable}
          highlightSpanIds={highlightSpanIds}
        />
      </Card>
      <div className="grid gap-5 sm:grid-cols-2">
        <Card>{text(EditorSection.labs)}</Card>
        <Card>
          <FollowUpSection
            followUp={sections.followUp}
            editor={editor}
            isEditable={isEditable}
            from={followUpFrom}
          />
        </Card>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Card>{text(EditorSection.dietAvoid)}</Card>
        <Card>{text(EditorSection.dietEat)}</Card>
      </div>
      <Card>{text(EditorSection.advice)}</Card>
    </div>
  );
}
