import { drawPage } from './drawPage';
import type { PageSizeMm } from './drawPage';
import { imagePdf } from './imagePdf';
import type { ImagePdfPage } from './imagePdf';

export type { PageSizeMm } from './drawPage';

/** About 290 dpi: print-sharp text, and a few hundred KB a page. */
const RENDER_SCALE = 3;
const JPEG_QUALITY = 0.92;

function toJpeg(canvas: HTMLCanvasElement): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (file) =>
        file ? resolve(file) : reject(new Error('The page has no image.')),
      'image/jpeg',
      JPEG_QUALITY,
    );
  });
}

/**
 * `pages` as a PDF whose every page is `size`, drawn in the browser, so the
 * file is the pages the user sees: their margins, their fonts, this computer's
 * settings. Fails if the browser won't draw them (an older Safari refuses).
 */
export async function pagesToPdf(
  pages: HTMLElement[],
  size: PageSizeMm,
): Promise<Blob> {
  const images: ImagePdfPage[] = [];
  // One at a time: a drawn page takes tens of megabytes until it's a JPEG.
  for (const page of pages) {
    const canvas = await drawPage(page, size, RENDER_SCALE);
    images.push({
      jpeg: new Uint8Array(await (await toJpeg(canvas)).arrayBuffer()),
      widthPx: canvas.width,
      heightPx: canvas.height,
      widthMm: size.width,
      heightMm: size.height,
    });
  }
  return imagePdf(images);
}
