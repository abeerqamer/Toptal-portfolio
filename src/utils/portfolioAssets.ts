export type AssetCategory = 'cover' | 'slide';
export type AssetFilter = 'all' | AssetCategory;
export type ExportFormat = 'png' | 'jpg';
export type ProjectId = 'trancheo' | 'goalbate' | 'yazio' | 'goodsalt';

export interface PortfolioProject {
  id: ProjectId;
  name: string;
  headline: string;
  description: string;
  accentColor: string;
  coverSpec: string;
  slideSpec: string;
}

export interface PortfolioAsset {
  id: string;
  projectId: ProjectId;
  order: string;
  title: string;
  subtitle: string;
  category: AssetCategory;
  aspectRatio: '3:2' | '4:3';
  usageLabel: string;
  stageColor: string;
  src: string;
  slug: string;
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'trancheo',
    name: 'Trancheo',
    headline: 'Trancheo portfolio cover and UX presentation slides',
    description:
      'BNPL mobile wallet case study exported as a 3:2 petrol-teal hero cover and six labeled 4:3 slides on solid pastel ice-blue (#D8EEF8).',
    accentColor: '#044B67',
    coverSpec:
      'Exact 3:2 ratio exported at 1800×1200px against deep petrol teal (#044B67) for maximum portfolio grid contrast.',
    slideSpec:
      'Six labeled 4:3 presentation slides exported at 1600×1200px on solid pastel ice-blue (#D8EEF8) matching Toptal requirements.',
  },
  {
    id: 'goalbate',
    name: 'GoalBate',
    headline: 'GoalBate portfolio cover and UX presentation slides',
    description:
      'Football fan social & live debate platform featuring a 3:2 angled multi-screen cover and six clean 4:3 case study slides on cool ice-slate (#EAF3F8).',
    accentColor: '#018FB6',
    coverSpec:
      'Exact 3:2 ratio exported at 1800×1200px showcasing angled Splash, Feed, Debates, Fan Experience, Profile, and Club Picker screens.',
    slideSpec:
      'Six 4:3 presentation slides exported at 1600×1200px on cool ice-slate (#EAF3F8) with clean screen labels underneath.',
  },
  {
    id: 'yazio',
    name: 'Yazio UX',
    headline: 'Yazio UX wireframe redesign and A/B usability case study',
    description:
      'Nutrition logging UX overhaul on pastel sage-teal (#DCEFED), pairing persona research, Maze baseline heatmaps (28.2s), dark-mode wireframes, and A/B test validation (7.3s).',
    accentColor: '#0F766E',
    coverSpec:
      'Exact 3:2 ratio exported at 1800×1200px pairing the dark-mode Today nutrition diary and direct ingredient search wireframes on pastel sage-teal (#DCEFED).',
    slideSpec:
      'Six 4:3 UX case study slides exported at 1600×1200px on pastel sage-teal (#DCEFED) with zero external labels.',
  },
  {
    id: 'goodsalt',
    name: 'Good Salt Life',
    headline: 'Good Salt Life e-commerce website redesign case study',
    description:
      'B2C wellness & household e-commerce redesign pairing your 3:2 desktop & mobile mockup cover with four single-page slides (with intact headers) and Desktop & Mobile Before/After comparisons.',
    accentColor: '#0E7490',
    coverSpec:
      'Exact 3:2 ratio exported at 1800×1200px displaying your MacBook & iPhone Good Salt Life mockup centered cleanly on matching pastel teal (#B6D9DF).',
    slideSpec:
      'Six 4:3 slides (1600×1200px): Homepage, Product Detail, About Us, Blogs, Desktop Before & After, and Mobile Before & After on pastel wellness-teal (#DCF1F0).',
  },
];

export const PORTFOLIO_ASSETS: PortfolioAsset[] = [
  {
    id: 'trancheo-hero-cover',
    projectId: 'trancheo',
    order: 'Cover 01',
    title: 'High-Contrast Hero Cover',
    subtitle:
      'Elevated 3-screen hero composition pairing Splash, Home, and Orders against deep petrol teal (#044B67) for maximum click-through.',
    category: 'cover',
    aspectRatio: '3:2',
    usageLabel: 'Primary Toptal Thumbnail',
    stageColor: '#044B67',
    src: '/src/assets/images/trancheo_hero_cover_v4_1796926314765.jpg',
    slug: 'trancheo-hero-cover-3x2',
  },
  {
    id: 'trancheo-slide-01-onboarding',
    projectId: 'trancheo',
    order: 'Slide 01',
    title: 'Upfront BNPL Onboarding',
    subtitle:
      'Labeled onboarding sequence covering partner discovery, Pay-in-4 installment split, and transparent payment tracking.',
    category: 'slide',
    aspectRatio: '4:3',
    usageLabel: 'Case Study Slide 01',
    stageColor: '#D8EEF8',
    src: '/src/assets/images/trancheo_slide_01_final.jpg',
    slug: 'trancheo-slide-01-onboarding-4x3',
  },
  {
    id: 'trancheo-slide-02-home-explore',
    projectId: 'trancheo',
    order: 'Slide 02',
    title: 'Home & Explore Discovery',
    subtitle:
      'Labeled merchant home feed paired with Explore brand directory search and shopping categories.',
    category: 'slide',
    aspectRatio: '4:3',
    usageLabel: 'Case Study Slide 02',
    stageColor: '#D8EEF8',
    src: '/src/assets/images/trancheo_slide_02_final.jpg',
    slug: 'trancheo-slide-02-home-explore-4x3',
  },
  {
    id: 'trancheo-slide-03-stores-decathlon',
    projectId: 'trancheo',
    order: 'Slide 03',
    title: 'Stores Map & In-Store Wallet',
    subtitle:
      'Labeled local store finder map leading into the 5-step Decathlon in-store QR wallet guide.',
    category: 'slide',
    aspectRatio: '4:3',
    usageLabel: 'Case Study Slide 03',
    stageColor: '#D8EEF8',
    src: '/src/assets/images/trancheo_slide_03_final.jpg',
    slug: 'trancheo-slide-03-stores-decathlon-4x3',
  },
  {
    id: 'trancheo-slide-04-amount-pay3',
    projectId: 'trancheo',
    order: 'Slide 04',
    title: 'Spend Entry & Pay-in-3 Plan',
    subtitle:
      'Labeled in-store spend amount keypad transitioning directly into the 3-part installment setup.',
    category: 'slide',
    aspectRatio: '4:3',
    usageLabel: 'Case Study Slide 04',
    stageColor: '#D8EEF8',
    src: '/src/assets/images/trancheo_slide_04_final.jpg',
    slug: 'trancheo-slide-04-amount-pay3-4x3',
  },
  {
    id: 'trancheo-slide-05-pay4-summary',
    projectId: 'trancheo',
    order: 'Slide 05',
    title: 'Pay-in-4 & Payment Summary',
    subtitle:
      'Labeled 4-part split option paired with the confirmed Decathlon transaction summary receipt.',
    category: 'slide',
    aspectRatio: '4:3',
    usageLabel: 'Case Study Slide 05',
    stageColor: '#D8EEF8',
    src: '/src/assets/images/trancheo_slide_05_final.jpg',
    slug: 'trancheo-slide-05-pay4-summary-4x3',
  },
  {
    id: 'trancheo-slide-06-details-orders',
    projectId: 'trancheo',
    order: 'Slide 06',
    title: 'Order Details & Orders Hub',
    subtitle:
      'Labeled itemized order receipt (MANNELLI FIORELLA -25,89 €) alongside the live Orders repayment dashboard.',
    category: 'slide',
    aspectRatio: '4:3',
    usageLabel: 'Case Study Slide 06',
    stageColor: '#D8EEF8',
    src: '/src/assets/images/trancheo_slide_06_final.jpg',
    slug: 'trancheo-slide-06-details-orders-4x3',
  },
  {
    id: 'goalbate-cover-3x2',
    projectId: 'goalbate',
    order: 'Cover 01',
    title: 'Angled Multi-Screen Hero Cover',
    subtitle:
      'Dynamic isometric-angled mosaic pairing Splash, Onboarding, My Feed, Live Debates, Fan Experience, User Profile, and Select Clubs on crisp ice-white.',
    category: 'cover',
    aspectRatio: '3:2',
    usageLabel: 'Primary Toptal Thumbnail',
    stageColor: '#F5F9FC',
    src: '/src/assets/images/goalbate_cover_v2_3x2.jpg',
    slug: 'goalbate-cover-3x2',
  },
  {
    id: 'goalbate-slide-01-wireframes-system',
    projectId: 'goalbate',
    order: 'Slide 01',
    title: 'Architecture & Design System',
    subtitle:
      'Cleanly framed structural user-flow wireframes paired with the cyan-emerald color system, Avenir typography, and interactive UI kit.',
    category: 'slide',
    aspectRatio: '4:3',
    usageLabel: 'Case Study Slide 01',
    stageColor: '#EAF3F8',
    src: '/src/assets/images/goalbate_slide_01_v2.jpg',
    slug: 'goalbate-slide-01-architecture-system-4x3',
  },
  {
    id: 'goalbate-slide-02-entry-auth',
    projectId: 'goalbate',
    order: 'Slide 02',
    title: 'Splash & Authentication Flow',
    subtitle:
      'Matchday splash screen transitioning into streamlined Sign In and Create Account screens with clean bottom labels.',
    category: 'slide',
    aspectRatio: '4:3',
    usageLabel: 'Case Study Slide 02',
    stageColor: '#EAF3F8',
    src: '/src/assets/images/goalbate_slide_02_v2.jpg',
    slug: 'goalbate-slide-02-entry-auth-4x3',
  },
  {
    id: 'goalbate-slide-03-onboarding',
    projectId: 'goalbate',
    order: 'Slide 03',
    title: '3-Step Fan Onboarding',
    subtitle:
      'Onboarding sequence introducing live football conversations, Fan Experience moments, and club communities.',
    category: 'slide',
    aspectRatio: '4:3',
    usageLabel: 'Case Study Slide 03',
    stageColor: '#EAF3F8',
    src: '/src/assets/images/goalbate_slide_03_v2.jpg',
    slug: 'goalbate-slide-03-onboarding-4x3',
  },
  {
    id: 'goalbate-slide-04-personalization',
    projectId: 'goalbate',
    order: 'Slide 04',
    title: 'Club & Fan Personalization',
    subtitle:
      'Favorite club search, league directory (England, Spain, Germany), and fan follow graph on cool ice-slate.',
    category: 'slide',
    aspectRatio: '4:3',
    usageLabel: 'Case Study Slide 04',
    stageColor: '#EAF3F8',
    src: '/src/assets/images/goalbate_slide_04_v2.jpg',
    slug: 'goalbate-slide-04-personalization-4x3',
  },
  {
    id: 'goalbate-slide-05-feed-debates',
    projectId: 'goalbate',
    order: 'Slide 05',
    title: 'Club Feed & Live Debates',
    subtitle:
      'Proportioned supporter banter feed alongside live matchday debate polls and vote percentages.',
    category: 'slide',
    aspectRatio: '4:3',
    usageLabel: 'Case Study Slide 05',
    stageColor: '#EAF3F8',
    src: '/src/assets/images/goalbate_slide_05_v2.jpg',
    slug: 'goalbate-slide-05-feed-debates-4x3',
  },
  {
    id: 'goalbate-slide-06-fan-profile',
    projectId: 'goalbate',
    order: 'Slide 06',
    title: 'Fan Experience & Supporter Profile',
    subtitle:
      'Un-distorted full-bleed stadium Fan Experience moments paired with the Alexander Diaz user profile hub.',
    category: 'slide',
    aspectRatio: '4:3',
    usageLabel: 'Case Study Slide 06',
    stageColor: '#EAF3F8',
    src: '/src/assets/images/goalbate_slide_06_v2.jpg',
    slug: 'goalbate-slide-06-fan-profile-4x3',
  },
  {
    id: 'yazio-cover-3x2',
    projectId: 'yazio',
    order: 'Cover 01',
    title: 'Wireframe Diary & Direct Search Cover',
    subtitle:
      'Dark-mode Today nutrition summary wireframe ("1,966 Remaining") paired side-by-side with the Select a meal direct search wireframe on pastel sage-teal (#DCEFED).',
    category: 'cover',
    aspectRatio: '3:2',
    usageLabel: 'Primary Toptal Thumbnail',
    stageColor: '#DCEFED',
    src: '/src/assets/images/yazio_cover_3x2.jpg',
    slug: 'yazio-cover-3x2',
  },
  {
    id: 'yazio-slide-01-persona-competitors',
    projectId: 'yazio',
    order: 'Slide 01',
    title: 'User Persona & Competitive Analysis',
    subtitle:
      'Annas Jawaid (M) persona card capturing eating habit needs and logging friction alongside MyFitnessPal and Lose It! pros/cons analysis.',
    category: 'slide',
    aspectRatio: '4:3',
    usageLabel: 'Case Study Slide 01',
    stageColor: '#DCEFED',
    src: '/src/assets/images/yazio_slide_01_persona_competitors.jpg',
    slug: 'yazio-slide-01-persona-competitors-4x3',
  },
  {
    id: 'yazio-slide-02-baseline-maze',
    projectId: 'yazio',
    order: 'Slide 02',
    title: 'Baseline Maze Heatmaps & Metrics',
    subtitle:
      'Existing app usability benchmark across 9 testers revealing a 22.2% unfinished rate, 35.6% misclick rate, and 28.2s average logging duration.',
    category: 'slide',
    aspectRatio: '4:3',
    usageLabel: 'Case Study Slide 02',
    stageColor: '#DCEFED',
    src: '/src/assets/images/yazio_slide_02_baseline_maze.jpg',
    slug: 'yazio-slide-02-baseline-maze-4x3',
  },
  {
    id: 'yazio-slide-03-wireframes-top',
    projectId: 'yazio',
    order: 'Slide 03',
    title: 'Proposed Wireframes: Entry & Search',
    subtitle:
      'Redesigned dark-mode user flow across Today, Select a meal direct search, and Breakfast query autocomplete.',
    category: 'slide',
    aspectRatio: '4:3',
    usageLabel: 'Case Study Slide 03',
    stageColor: '#DCEFED',
    src: '/src/assets/images/yazio_slide_03_wireframes_top.jpg',
    slug: 'yazio-slide-03-wireframes-entry-4x3',
  },
  {
    id: 'yazio-slide-04-wireframes-bottom',
    projectId: 'yazio',
    order: 'Slide 04',
    title: 'Proposed Wireframes: Quantity & Summary',
    subtitle:
      'Redesigned quantity keypad ("Fried Egg 83 Calories"), quick multi-item Breakfast staging, and live Updated Today summary (350 Eaten).',
    category: 'slide',
    aspectRatio: '4:3',
    usageLabel: 'Case Study Slide 04',
    stageColor: '#DCEFED',
    src: '/src/assets/images/yazio_slide_04_wireframes_bottom.jpg',
    slug: 'yazio-slide-04-wireframes-summary-4x3',
  },
  {
    id: 'yazio-slide-05-ab-flow1-maze',
    projectId: 'yazio',
    order: 'Slide 05',
    title: 'A/B Test Flow 1: Button Entry (9.6s)',
    subtitle:
      'Maze validation for Flow 1 (+ Add Food CTA) achieving 100% direct success, 0% unfinished, 7.4% misclick rate, and 9.6s average task time.',
    category: 'slide',
    aspectRatio: '4:3',
    usageLabel: 'Case Study Slide 05',
    stageColor: '#DCEFED',
    src: '/src/assets/images/yazio_slide_05_ab_flow1_maze.jpg',
    slug: 'yazio-slide-05-ab-flow1-9-6s-4x3',
  },
  {
    id: 'yazio-slide-06-ab-flow2-maze',
    projectId: 'yazio',
    order: 'Slide 06',
    title: 'A/B Test Flow 2: Direct Search (7.3s)',
    subtitle:
      'Winning direct search bar flow achieving 100% direct success, 0% unfinished missions, 0% misclick rate, and 7.3s average duration (-74% vs baseline).',
    category: 'slide',
    aspectRatio: '4:3',
    usageLabel: 'Case Study Slide 06',
    stageColor: '#DCEFED',
    src: '/src/assets/images/yazio_slide_06_ab_flow2_maze.jpg',
    slug: 'yazio-slide-06-ab-flow2-7-3s-4x3',
  },
  {
    id: 'goodsalt-cover-3x2',
    projectId: 'goodsalt',
    order: 'Cover 01',
    title: 'Desktop & Mobile Hero Mockup Cover',
    subtitle:
      'MacBook & iPhone responsive Good Salt Life storefront mockup framed symmetrically at exact 3:2 (1800×1200px) on matching pastel teal (#B6D9DF).',
    category: 'cover',
    aspectRatio: '3:2',
    usageLabel: 'Primary Toptal Thumbnail',
    stageColor: '#B6D9DF',
    src: '/src/assets/images/goodsalt_cover_3x2.jpg',
    slug: 'goodsalt-cover-3x2',
  },
  {
    id: 'goodsalt-slide-01-home-responsive',
    projectId: 'goodsalt',
    order: 'Slide 01',
    title: 'Redesigned Homepage (Desktop)',
    subtitle:
      'Single-page desktop view starting cleanly at the top header bar, featuring Clean Care For Home hero, trust badges strip, and featured product catalog.',
    category: 'slide',
    aspectRatio: '4:3',
    usageLabel: 'Case Study Slide 01',
    stageColor: '#DCF1F0',
    src: '/src/assets/images/goodsalt_slide_01.jpg',
    slug: 'goodsalt-slide-01-homepage-4x3',
  },
  {
    id: 'goodsalt-slide-02-pdp',
    projectId: 'goodsalt',
    order: 'Slide 02',
    title: 'Product Detail Page',
    subtitle:
      'Single-page desktop PDP starting from the site header, pairing the All-Purpose Cleaner gallery with subscription savings tiers and verified eco badges.',
    category: 'slide',
    aspectRatio: '4:3',
    usageLabel: 'Case Study Slide 02',
    stageColor: '#DCF1F0',
    src: '/src/assets/images/goodsalt_slide_02.jpg',
    slug: 'goodsalt-slide-02-pdp-4x3',
  },
  {
    id: 'goodsalt-slide-03-about',
    projectId: 'goodsalt',
    order: 'Slide 03',
    title: 'About Us Page',
    subtitle:
      'Single-page brand story view with full top navigation, About Us banner, and Sustainability & Wellness For All photo collage.',
    category: 'slide',
    aspectRatio: '4:3',
    usageLabel: 'Case Study Slide 03',
    stageColor: '#DCF1F0',
    src: '/src/assets/images/goodsalt_slide_03.jpg',
    slug: 'goodsalt-slide-03-about-us-4x3',
  },
  {
    id: 'goodsalt-slide-04-blogs',
    projectId: 'goodsalt',
    order: 'Slide 04',
    title: 'Editorial Blogs Page',
    subtitle:
      'Single-page wellness content hub starting from the site header, featuring the Blogs hero banner and Featured Posts editorial bento.',
    category: 'slide',
    aspectRatio: '4:3',
    usageLabel: 'Case Study Slide 04',
    stageColor: '#DCF1F0',
    src: '/src/assets/images/goodsalt_slide_04.jpg',
    slug: 'goodsalt-slide-04-blogs-4x3',
  },
  {
    id: 'goodsalt-slide-05-desktop-before-after',
    projectId: 'goodsalt',
    order: 'Slide 05',
    title: 'Desktop Redesign: Before & After',
    subtitle:
      'Full-length uncropped desktop homepage comparison contrasting the legacy scroll against the modern B2C storefront from header to footer.',
    category: 'slide',
    aspectRatio: '4:3',
    usageLabel: 'Case Study Slide 05',
    stageColor: '#DCF1F0',
    src: '/src/assets/images/goodsalt_slide_05.jpg',
    slug: 'goodsalt-slide-05-desktop-before-after-4x3',
  },
  {
    id: 'goodsalt-slide-06-mobile-before-after',
    projectId: 'goodsalt',
    order: 'Slide 06',
    title: 'Mobile Redesign: Before & After',
    subtitle:
      'Full-length uncropped mobile homepage comparison from header to footer, contrasting the legacy scroll against the redesigned B2C mobile storefront.',
    category: 'slide',
    aspectRatio: '4:3',
    usageLabel: 'Case Study Slide 06',
    stageColor: '#DCF1F0',
    src: '/src/assets/images/goodsalt_slide_06.jpg',
    slug: 'goodsalt-slide-06-mobile-before-after-4x3',
  },
];

export function filterAssets(
  assets: readonly PortfolioAsset[],
  filter: AssetFilter,
): PortfolioAsset[] {
  if (filter === 'all') {
    return [...assets];
  }
  return assets.filter((asset) => asset.category === filter);
}

export function filterAssetsByProject(
  assets: readonly PortfolioAsset[],
  projectId: ProjectId,
  filter: AssetFilter,
): PortfolioAsset[] {
  const projectAssets = assets.filter((asset) => asset.projectId === projectId);
  return filterAssets(projectAssets, filter);
}

export function buildDownloadFilename(
  asset: Pick<PortfolioAsset, 'slug'>,
  format: ExportFormat,
): string {
  const cleanSlug = asset.slug.trim().replace(/[^a-z0-9-_]+/gi, '-').replace(/^-+|-+$/g, '');
  return `${cleanSlug || 'portfolio-asset'}.${format}`;
}

export function countByCategory(assets: readonly PortfolioAsset[]): {
  all: number;
  cover: number;
  slide: number;
} {
  let cover = 0;
  let slide = 0;
  for (const asset of assets) {
    if (asset.category === 'cover') cover += 1;
    if (asset.category === 'slide') slide += 1;
  }
  return {
    all: assets.length,
    cover,
    slide,
  };
}

export function getTargetExportDimensions(aspectRatio: '3:2' | '4:3'): {
  width: number;
  height: number;
} {
  if (aspectRatio === '4:3') {
    return { width: 1600, height: 1200 };
  }
  return { width: 1800, height: 1200 };
}

export function computeCoverDrawRect(
  srcWidth: number,
  srcHeight: number,
  targetWidth: number,
  targetHeight: number,
): { dx: number; dy: number; dw: number; dh: number } {
  const scale = Math.max(targetWidth / srcWidth, targetHeight / srcHeight);
  const dw = srcWidth * scale;
  const dh = srcHeight * scale;
  const dx = (targetWidth - dw) / 2;
  const dy = (targetHeight - dh) / 2;
  return { dx, dy, dw, dh };
}
