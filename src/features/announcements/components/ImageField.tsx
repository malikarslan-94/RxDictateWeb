import { Button, Icon, Spinner } from '@/ui';
import { cx } from '@/utils/classes';

import { announcementsCopy } from '../copy';
import type { useAnnouncementImage } from '../hooks/useAnnouncementImage';

const copy = announcementsCopy.editor;

export type ImageFieldProps = {
  image: ReturnType<typeof useAnnouncementImage>;
};

/** The announcement's picture: choose one, see it, replace or remove it. */
export function ImageField({ image }: ImageFieldProps) {
  return (
    <div className="flex flex-col gap-2">
      <p className="text-label">{copy.image}</p>
      <div className="flex items-center gap-4">
        {image.previewUrl ? (
          <img
            src={image.previewUrl}
            alt=""
            className="h-20 w-36 rounded-control border border-border object-cover"
          />
        ) : null}
        {image.isUploading ? <Spinner className="size-5" /> : null}
        <Button
          label={image.hasImage ? copy.replaceImage : copy.chooseImage}
          variant="secondary"
          size="small"
          icon={<Icon name="image" className="size-4" />}
          disabled={image.isUploading}
          onClick={image.choose}
        />
        {image.hasImage ? (
          <Button
            label={copy.removeImage}
            variant="text"
            size="small"
            disabled={image.isUploading}
            onClick={image.remove}
          />
        ) : null}
        <input
          ref={image.inputRef}
          type="file"
          accept={image.accept}
          className="hidden"
          onChange={image.onFile}
        />
      </div>
      <p
        className={cx(
          'text-meta',
          image.error ? 'text-danger' : 'text-ink-secondary',
        )}
      >
        {image.error ?? copy.imageHint}
      </p>
    </div>
  );
}
