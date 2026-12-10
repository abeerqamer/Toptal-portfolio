import { useState } from 'react';
import { Check, Download, Expand, ImageOff } from 'lucide-react';
import {
  ExportFormat,
  PortfolioAsset,
  getTargetExportDimensions,
} from '../utils/portfolioAssets';
import { downloadPortfolioAsset } from '../utils/download';

interface AssetCardProps {
  asset: PortfolioAsset;
  onPreview: (asset: PortfolioAsset) => void;
}

export function AssetCard({ asset, onPreview }: AssetCardProps) {
  const [imageError, setImageError] = useState(false);
  const [downloadingFormat, setDownloadingFormat] = useState<ExportFormat | null>(null);
  const [downloadedFormat, setDownloadedFormat] = useState<ExportFormat | null>(null);
  const [downloadError, setDownloadError] = useState<string | null>(null);

  async function handleDownload(format: ExportFormat) {
    setDownloadError(null);
    setDownloadingFormat(format);
    try {
      await downloadPortfolioAsset(asset, format);
      setDownloadedFormat(format);
      window.setTimeout(() => {
        setDownloadedFormat((current) => (current === format ? null : current));
      }, 2200);
    } catch {
      setDownloadError('Could not export image. Try again.');
    } finally {
      setDownloadingFormat(null);
    }
  }

  const stageBgMap: Record<string, string> = {
    '#044B67': 'bg-[#044B67]',
    '#0D1317': 'bg-[#0D1317]',
    '#B6D9DF': 'bg-[#B6D9DF]',
    '#D8EEF8': 'bg-[#D8EEF8]',
    '#CFE9F6': 'bg-[#CFE9F6]',
    '#DCF3E8': 'bg-[#DCF3E8]',
    '#DCF1F0': 'bg-[#DCF1F0]',
    '#DCEFED': 'bg-[#DCEFED]',
    '#EAF3F8': 'bg-[#EAF3F8]',
    '#F5F9FC': 'bg-[#F5F9FC]',
    '#F4FAFD': 'bg-[#F4FAFD]',
  };
  const stageBgClass = stageBgMap[asset.stageColor] ?? 'bg-[#D8EEF8]';
  const exportDims = getTargetExportDimensions(asset.aspectRatio);

  return (
    <article className="flex flex-col bg-white border border-slate-200 rounded-2xl overflow-hidden transition-colors duration-200 hover:border-slate-300">
      <div className={`relative ${stageBgClass} border-b border-slate-200/80`}>
        <button
          type="button"
          onClick={() => onPreview(asset)}
          aria-label={`Preview ${asset.title}`}
          className="group relative block w-full aspect-[4/3] overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#044B67] cursor-pointer"
        >
          {imageError ? (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#E3F3FA] px-6 text-center text-[#044B67]">
              <ImageOff className="h-7 w-7 opacity-70" aria-hidden="true" />
              <span className="text-sm font-semibold">{asset.title}</span>
            </div>
          ) : (
            <img
              src={asset.src}
              alt={`${asset.title} (${asset.aspectRatio})`}
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="h-full w-full object-contain transition-transform duration-200 ease-out group-hover:scale-[1.015]"
            />
          )}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg bg-slate-900/80 px-2.5 py-1.5 text-xs font-medium text-white opacity-0 transition-opacity duration-150 group-hover:opacity-100"
          >
            <Expand className="h-3.5 w-3.5" />
            <span>Expand</span>
          </span>
        </button>
      </div>

      <div className="flex flex-1 flex-col justify-between gap-5 p-5 sm:p-6">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 tabular-nums">
            <span className="text-[#044B67] font-semibold">{asset.order}</span>
            <span aria-hidden="true">·</span>
            <span>{asset.aspectRatio}</span>
            <span aria-hidden="true">·</span>
            <span>
              {exportDims.width}×{exportDims.height}px
            </span>
            <span aria-hidden="true">·</span>
            <span>{asset.usageLabel}</span>
          </div>
          <h2 className="text-xl font-semibold tracking-tight text-slate-900">
            {asset.title}
          </h2>
          <p className="text-sm leading-relaxed text-slate-600">{asset.subtitle}</p>
        </div>

        <div className="space-y-2 pt-3 border-t border-slate-100">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleDownload('png')}
              disabled={downloadingFormat !== null}
              aria-label={`Download ${asset.title} as PNG`}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#044B67] px-3 sm:px-4 py-2.5 text-xs sm:text-sm font-medium text-white transition-colors duration-150 hover:bg-[#033A50] disabled:opacity-60 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#044B67]"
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
              aria-label={`Download ${asset.title} as JPG`}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 sm:px-4 py-2.5 text-xs sm:text-sm font-medium text-slate-800 transition-colors duration-150 hover:bg-slate-50 disabled:opacity-60 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#044B67]"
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

            <button
              type="button"
              onClick={() => onPreview(asset)}
              aria-label={`Open full preview for ${asset.title}`}
              className="ml-auto inline-flex items-center justify-center gap-1.5 rounded-lg px-2.5 sm:px-3 py-2.5 text-xs sm:text-sm font-medium text-slate-600 transition-colors duration-150 hover:bg-slate-100 hover:text-slate-900 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#044B67]"
            >
              <Expand className="h-4 w-4" aria-hidden="true" />
              <span>Preview</span>
            </button>
          </div>

          {downloadError && (
            <p role="alert" className="text-xs font-medium text-red-700">
              {downloadError}
            </p>
          )}
        </div>
      </div>
    </article>
  );
}
