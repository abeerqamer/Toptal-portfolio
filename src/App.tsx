import { useMemo, useState } from 'react';
import { Check, Download } from 'lucide-react';
import { AssetCard } from './components/AssetCard';
import { LightboxModal } from './components/LightboxModal';
import { downloadAllAssets } from './utils/download';
import {
  AssetFilter,
  PORTFOLIO_ASSETS,
  PORTFOLIO_PROJECTS,
  PortfolioAsset,
  ProjectId,
  countByCategory,
  filterAssetsByProject,
} from './utils/portfolioAssets';

export default function App() {
  const [activeProjectId, setActiveProjectId] = useState<ProjectId>('goodsalt');
  const [activeFilter, setActiveFilter] = useState<AssetFilter>('all');
  const [previewAsset, setPreviewAsset] = useState<PortfolioAsset | null>(null);
  const [downloadingAll, setDownloadingAll] = useState(false);
  const [downloadedAll, setDownloadedAll] = useState(false);
  const [batchError, setBatchError] = useState<string | null>(null);

  const activeProject = useMemo(
    () => PORTFOLIO_PROJECTS.find((p) => p.id === activeProjectId) ?? PORTFOLIO_PROJECTS[0],
    [activeProjectId],
  );

  const projectAssets = useMemo(
    () => filterAssetsByProject(PORTFOLIO_ASSETS, activeProjectId, 'all'),
    [activeProjectId],
  );

  const visibleAssets = useMemo(
    () => filterAssetsByProject(PORTFOLIO_ASSETS, activeProjectId, activeFilter),
    [activeProjectId, activeFilter],
  );

  const counts = useMemo(() => countByCategory(projectAssets), [projectAssets]);

  function handleSelectProject(projectId: ProjectId) {
    setActiveProjectId(projectId);
    setActiveFilter('all');
    setPreviewAsset(null);
    setBatchError(null);
  }

  async function handleDownloadAll() {
    setBatchError(null);
    setDownloadingAll(true);
    try {
      await downloadAllAssets(visibleAssets, 'png');
      setDownloadedAll(true);
      window.setTimeout(() => setDownloadedAll(false), 2500);
    } catch {
      setBatchError('Batch export failed. Try downloading assets individually.');
    } finally {
      setDownloadingAll(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-4">
          <a
            href="#top"
            className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#044B67]"
          >
            Toptal Portfolio Studio
          </a>

          <nav
            aria-label="Portfolio projects"
            className="flex items-center gap-1 rounded-xl bg-slate-100 p-1 overflow-x-auto"
          >
            {PORTFOLIO_PROJECTS.map((project) => {
              const isSelected = project.id === activeProjectId;
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => handleSelectProject(project.id)}
                  aria-pressed={isSelected}
                  className={`rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {project.name}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={handleDownloadAll}
              disabled={downloadingAll || visibleAssets.length === 0}
              className="inline-flex items-center gap-2 rounded-lg bg-[#044B67] px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#033A50] disabled:opacity-60 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#044B67]"
            >
              {downloadedAll ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>All Exported</span>
                </>
              ) : (
                <>
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>{downloadingAll ? 'Exporting...' : `Download ${activeProject.name} PNG`}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="mx-auto w-full max-w-6xl flex-1 px-6 py-12">
        <section className="flex flex-col gap-6 pb-10 border-b border-slate-200 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-3">
            <p className="text-sm font-medium" style={{ color: activeProject.accentColor }}>
              Toptal Senior Product Designer Case Study · {activeProject.name}
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance">
              {activeProject.headline}
            </h1>
            <p className="text-base leading-relaxed text-slate-600">{activeProject.description}</p>
          </div>

          <div
            role="group"
            aria-label="Filter assets by format"
            className="inline-flex items-center gap-1 self-start rounded-xl bg-slate-200/70 p-1 shrink-0"
          >
            <button
              type="button"
              onClick={() => setActiveFilter('all')}
              aria-pressed={activeFilter === 'all'}
              className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                activeFilter === 'all'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              All ({counts.all})
            </button>
            <button
              type="button"
              onClick={() => setActiveFilter('cover')}
              aria-pressed={activeFilter === 'cover'}
              className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                activeFilter === 'cover'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              3:2 Cover ({counts.cover})
            </button>
            <button
              type="button"
              onClick={() => setActiveFilter('slide')}
              aria-pressed={activeFilter === 'slide'}
              className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                activeFilter === 'slide'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              4:3 Slides ({counts.slide})
            </button>
          </div>
        </section>

        {batchError && (
          <p role="alert" className="mt-6 text-sm font-medium text-red-700">
            {batchError}
          </p>
        )}

        <section id="assets" aria-label="Exportable portfolio assets" className="pt-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {visibleAssets.map((asset) => (
              <AssetCard key={asset.id} asset={asset} onPreview={setPreviewAsset} />
            ))}
          </div>
        </section>

        <section
          id="specs"
          className="mt-14 border-t border-slate-200 pt-8 grid grid-cols-1 gap-6 sm:grid-cols-3 text-sm"
        >
          <div className="space-y-1">
            <h3 className="font-semibold text-slate-900">Cover Thumbnail</h3>
            <p className="text-slate-600">{activeProject.coverSpec}</p>
          </div>
          <div className="space-y-1">
            <h3 className="font-semibold text-slate-900">Case Study Slides</h3>
            <p className="text-slate-600">{activeProject.slideSpec}</p>
          </div>
          <div className="space-y-1">
            <h3 className="font-semibold text-slate-900">Upload Formats</h3>
            <p className="text-slate-600">
              Export PNG or JPG automatically verified under the 5MB Toptal upload limit.
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5 text-xs text-slate-500">
          <span>Toptal Case Study Studio · {activeProject.name}</span>
          <span>1800×1200px (3:2) · 1600×1200px (4:3) · Max 5MB</span>
        </div>
      </footer>

      <LightboxModal asset={previewAsset} onClose={() => setPreviewAsset(null)} />
    </div>
  );
}
