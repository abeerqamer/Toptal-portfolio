import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PORTFOLIO_ASSETS,
  PORTFOLIO_PROJECTS,
  buildDownloadFilename,
  computeCoverDrawRect,
  countByCategory,
  filterAssets,
  filterAssetsByProject,
  getTargetExportDimensions,
} from './portfolioAssets';

test('each portfolio project has exactly 1 cover (3:2) and 6 slides (4:3)', () => {
  for (const project of PORTFOLIO_PROJECTS) {
    const projectAssets = filterAssetsByProject(PORTFOLIO_ASSETS, project.id, 'all');
    const covers = filterAssetsByProject(PORTFOLIO_ASSETS, project.id, 'cover');
    const slides = filterAssetsByProject(PORTFOLIO_ASSETS, project.id, 'slide');

    assert.equal(projectAssets.length, 7);
    assert.equal(covers.length, 1);
    assert.ok(covers.every((item) => item.aspectRatio === '3:2'));
    assert.equal(slides.length, 6);
    assert.ok(slides.every((item) => item.aspectRatio === '4:3'));
  }
});

test('filterAssets returns all assets when filter is all', () => {
  const result = filterAssets(PORTFOLIO_ASSETS, 'all');
  assert.equal(result.length, PORTFOLIO_ASSETS.length);
});

test('buildDownloadFilename produces sanitized format-specific filenames', () => {
  assert.equal(
    buildDownloadFilename({ slug: 'goalbate-cover-3x2' }, 'png'),
    'goalbate-cover-3x2.png',
  );
  assert.equal(
    buildDownloadFilename({ slug: 'trancheo slide 01!' }, 'jpg'),
    'trancheo-slide-01.jpg',
  );
});

test('countByCategory aggregates accurate per-project and global totals', () => {
  const trancheoCounts = countByCategory(
    filterAssetsByProject(PORTFOLIO_ASSETS, 'trancheo', 'all'),
  );
  assert.deepEqual(trancheoCounts, { all: 7, cover: 1, slide: 6 });

  const goalbateCounts = countByCategory(
    filterAssetsByProject(PORTFOLIO_ASSETS, 'goalbate', 'all'),
  );
  assert.deepEqual(goalbateCounts, { all: 7, cover: 1, slide: 6 });

  const yazioCounts = countByCategory(
    filterAssetsByProject(PORTFOLIO_ASSETS, 'yazio', 'all'),
  );
  assert.deepEqual(yazioCounts, { all: 7, cover: 1, slide: 6 });

  const goodsaltCounts = countByCategory(
    filterAssetsByProject(PORTFOLIO_ASSETS, 'goodsalt', 'all'),
  );
  assert.deepEqual(goodsaltCounts, { all: 7, cover: 1, slide: 6 });
});

test('getTargetExportDimensions returns exact Toptal-compliant pixel dimensions', () => {
  const slideDims = getTargetExportDimensions('4:3');
  assert.deepEqual(slideDims, { width: 1600, height: 1200 });
  assert.equal(slideDims.width * 3, slideDims.height * 4);

  const coverDims = getTargetExportDimensions('3:2');
  assert.deepEqual(coverDims, { width: 1800, height: 1200 });
  assert.equal(coverDims.width * 2, coverDims.height * 3);
});

test('computeCoverDrawRect fills target canvas uniformly without blank edges', () => {
  const rect = computeCoverDrawRect(1200, 896, 1600, 1200);
  assert.ok(rect.dw >= 1600);
  assert.ok(rect.dh >= 1200);
  assert.equal(Math.round(rect.dh), 1200);
  assert.ok(rect.dx <= 0);
});
