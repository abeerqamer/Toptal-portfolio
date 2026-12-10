import { useEffect, useState } from 'react';
import { Check, Download, X } from 'lucide-react';
import {
  ExportFormat,
  PortfolioAsset,
  getTargetExportDimensions,
} from '../utils/portfolioAssets';
import { downloadPortfolioAsset } from '../utils/download';

interface LightboxModalProps {
  asset: PortfolioAsset | null;
  onClose: () => void;
}

export function LightboxModal({ asset, onClose }: LightboxModalProps) {
  const [downloadingFormat, setDownloadingFormat] = useState<ExportFormat | null>(null);
  const [downloadedFormat, setDownloadedFormat] = useState<ExportFormat | null>(null);

  useEffect(() => {
    if (!asset) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose();
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [asset, onClose]);

  if (!asset) {
    return null;
  }

  async function handleDownload(format: ExportFormat) {
    if (!asset) return;
    setDownloadingFormat(format);
    try {
      await downloadPortfolioAsset(asset, format);
      setDownloadedFormat(format);
      window.setTimeout(() => {
        setDownloadedFormat((current) => (current === format ? null : current));
      }, 2200);
    } finally {
      setDownloadingFormat(null);
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 sm:p-8"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-6 py-4">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-500 tabular-nums">
              <span className="font-semibold text-[#044B67]">{asset.order}</span>
              <span aria-hidden="true">·</span>
              <span>{asset.aspectRatio}</span>
              <span aria-hidden="true">·</span>
              <span>
                {getTargetExportDimensions(asset.aspectRatio).width}×
                {getTargetExportDimensions(asset.aspectRatio).height}px
              </span>
              <span aria-hidden="true">·</span>
              <span>{asset.usageLabel}</span>
            </div>
            <h2
              id="lightbox-title"
              className="truncate text-lg font-semibold text-slate-900"
            >
              {asset.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close preview"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#044B67]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-auto bg-[#F0F7FA] p-4 sm:p-6 flex items-center justify-center">
          <img
            src={asset.src}
            alt={`${asset.title} full resolution preview`}
            referrerPolicy="no-referrer"
            className="max-h-[65vh] w-auto rounded-lg object-contain shadow-sm"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 px-6 py-4">
          <p className="text-sm text-slate-600">{asset.subtitle}</p>
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => handleDownload('png')}
              disabled={downloadingFormat !== null}
              className="inline-flex items-center gap-2 rounded-lg bg-[#044B67] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#033A50] disabled:opacity-60 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#044B67]"
            >
              {downloadedFormat === 'png' ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>Saved PNG</span>
                </>
              ) : (
                <>
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>{downloadingFormat === 'png' ? 'Exporting...' : 'Download PNG'}</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => handleDownload('jpg')}
              disabled={downloadingFormat !== null}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 transition-colors hover:bg-slate-50 disabled:opacity-60 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#044B67]"
            >
              {downloadedFormat === 'jpg' ? (
                <>
                  <Check className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                  <span>Saved JPG</span>
                </>
              ) : (
                <>
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>{downloadingFormat === 'jpg' ? 'Exporting...' : 'Download JPG'}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
