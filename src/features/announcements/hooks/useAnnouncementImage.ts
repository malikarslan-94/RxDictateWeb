import { useEffect, useRef, useState } from 'react';
import type { ChangeEvent } from 'react';

import { ANNOUNCEMENT_IMAGE } from '@/contract';
import type { AnnouncementView } from '@/contract';
import { messageFor, toApiError } from '@/lib/api';
import { putFile } from '@/lib/files';

import { useCreateAnnouncementImageMutation } from '../api';
import { announcementsCopy } from '../copy';

const copy = announcementsCopy.editor;
const IMAGE_TYPES: readonly string[] = ANNOUNCEMENT_IMAGE.contentTypes;
type ImageType = (typeof ANNOUNCEMENT_IMAGE.contentTypes)[number];

/**
 * The editor's image: picked, sent straight to storage, and its key put in
 * the form. The preview of a new pick is an object URL, let go when replaced.
 * `saved` is the image it started with (an announcement's, or what a company
 * sent before) and its signed link.
 */
export function useAnnouncementImage({
  imageKey,
  saved,
  onKey,
}: {
  imageKey: string | null;
  saved: Pick<AnnouncementView, 'imageKey' | 'image'> | null;
  onKey: (key: string | null) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [createTicket] = useCreateAnnouncementImageMutation();
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [localUrl, setLocalUrl] = useState<string | null>(null);

  useEffect(
    () => () => {
      if (localUrl) URL.revokeObjectURL(localUrl);
    },
    [localUrl],
  );

  const savedUrl =
    imageKey && imageKey === saved?.imageKey
      ? (saved.image?.url ?? null)
      : null;

  const upload = async (file: File) => {
    if (!IMAGE_TYPES.includes(file.type)) return setError(copy.imageWrongType);
    if (file.size > ANNOUNCEMENT_IMAGE.maxBytes) {
      return setError(copy.imageTooLarge);
    }
    setError(null);
    setIsUploading(true);
    try {
      const contentType = file.type as ImageType;
      const ticket = await createTicket({
        contentType,
        size: file.size,
      }).unwrap();
      await putFile(ticket.uploadUrl, file, contentType);
      setLocalUrl(URL.createObjectURL(file));
      onKey(ticket.fileKey);
    } catch (failure) {
      setError(messageFor(toApiError(failure)));
    } finally {
      setIsUploading(false);
    }
  };

  return {
    inputRef,
    accept: ANNOUNCEMENT_IMAGE.contentTypes.join(','),
    previewUrl: imageKey ? (localUrl ?? savedUrl) : null,
    hasImage: imageKey !== null,
    isUploading,
    error,
    choose: () => inputRef.current?.click(),
    onFile: (event: ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      // Let the same file be picked again after a failure.
      event.target.value = '';
      if (file) void upload(file);
    },
    remove: () => {
      setLocalUrl(null);
      onKey(null);
    },
  };
}
