import {
  ExportFormat,
  PortfolioAsset,
  buildDownloadFilename,
  computeCoverDrawRect,
  getTargetExportDimensions,
} from './portfolioAssets';

const MAX_EXPORT_BYTES = 5 * 1024 * 1024;

function triggerBrowserDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.rel = 'noopener';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function canvasToBlob(
  canvas: HTMLCanvasElement,
  mimeType: 'image/png' | 'image/jpeg',
  quality?: number,
): Promise<Blob> {
  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (converted) => {
        if (converted) {
          resolve(converted);
        } else {
          reject(new Error('Image export failed'));
        }
      },
      mimeType,
      quality,
    );
  });
}

async function renderNormalizedExportBlob(
  asset: PortfolioAsset,
  mimeType: 'image/png' | 'image/jpeg',
): Promise<Blob> {
  const response = await fetch(asset.src);
  if (!response.ok) {
    throw new Error(`Failed to fetch asset (${response.status})`);
  }
  const sourceBlob = await response.blob();
  const objectUrl = URL.createObjectURL(sourceBlob);

  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const element = new Image();
      element.onload = () => resolve(element);
      element.onerror = () => reject(new Error('Failed to decode image for export'));
      element.src = objectUrl;
    });

    const { width, height } = getTargetExportDimensions(asset.aspectRatio);
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Canvas 2D context unavailable');
    }

    ctx.fillStyle = asset.stageColor;
    ctx.fillRect(0, 0, width, height);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    const { dx, dy, dw, dh } = computeCoverDrawRect(
      img.naturalWidth,
      img.naturalHeight,
      width,
      height,
    );
    ctx.drawImage(img, dx, dy, dw, dh);

    if (mimeType === 'image/png') {
      const pngBlob = await canvasToBlob(canvas, 'image/png');
      if (pngBlob.size <= MAX_EXPORT_BYTES) {
        return pngBlob;
      }
      throw new Error('PNG exceeds 5MB limit; use JPG export.');
    }

    for (const quality of [0.95, 0.9, 0.84, 0.76]) {
      const jpgBlob = await canvasToBlob(canvas, 'image/jpeg', quality);
      if (jpgBlob.size <= MAX_EXPORT_BYTES) {
        return jpgBlob;
      }
    }

    return await canvasToBlob(canvas, 'image/jpeg', 0.7);
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

export async function downloadPortfolioAsset(
  asset: PortfolioAsset,
  format: ExportFormat,
): Promise<void> {
  const mimeType = format === 'png' ? 'image/png' : 'image/jpeg';
  const blob = await renderNormalizedExportBlob(asset, mimeType);
  const filename = buildDownloadFilename(asset, format);
  triggerBrowserDownload(blob, filename);
}

export async function downloadAllAssets(
  assets: readonly PortfolioAsset[],
  format: ExportFormat,
): Promise<void> {
  for (const asset of assets) {
    await downloadPortfolioAsset(asset, format);
    await new Promise((resolve) => window.setTimeout(resolve, 180));
  }
}
