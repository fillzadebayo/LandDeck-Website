import type { ImageMetadata } from 'astro';

const assetModules = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/**/*.{jpg,jpeg,png,webp}',
  { eager: true }
);

/**
 * Resolves any project image path (e.g. "/assets/aistudio/foo.jpg" or "/src/assets/images/bar.jpg")
 * into its Vite-bundled ImageMetadata so Astro's <Image /> can serve responsive WebP files.
 */
export function resolveOptimizedImage(assetPath: string): ImageMetadata | null {
  if (!assetPath || assetPath.toLowerCase().endsWith('.gif')) {
    return null;
  }

  let lookupKey = assetPath;
  if (assetPath.startsWith('/assets/aistudio/')) {
    lookupKey = assetPath.replace('/assets/aistudio/', '/src/assets/aistudio/');
  } else if (!assetPath.startsWith('/src/assets/')) {
    lookupKey = `/src/assets/${assetPath.replace(/^\/+/, '')}`;
  }

  const mod = assetModules[lookupKey];
  return mod ? mod.default : null;
}

export const STUDIO_MEDIA = {
  topePortrait: '/src/assets/images/tope_adebayo_portrait_1796637777835.jpg',
  collaboration: '/src/assets/images/studio_collaboration_human_1796637778526.jpg',
  reportCraft: '/src/assets/images/editorial_report_craft_1796637780057.jpg',
  policyDeck: '/src/assets/images/work_snapshot_policy_deck_1796638786154.jpg',
  dataViz: '/src/assets/images/work_snapshot_data_viz_1796638787065.jpg',
  pitchWorkshop: '/src/assets/images/work_snapshot_pitch_workshop_1796638786915.jpg',
  campaignShoot: '/src/assets/images/work_snapshot_campaign_shoot_1796638787344.jpg',
} as const;
