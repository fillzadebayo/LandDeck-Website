import type { ImageMetadata } from 'astro';

const assetModules = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/**/*.{jpg,jpeg,png,webp}'
);

/**
 * Resolves any project image path (e.g. "/assets/aistudio/foo.jpg" or "/src/assets/images/bar.jpg")
 * dynamically on demand so only actively rendered images are bundled into dist/_astro/.
 */
export async function resolveOptimizedImage(assetPath: string): Promise<ImageMetadata | null> {
  if (!assetPath || assetPath.toLowerCase().endsWith('.gif')) {
    return null;
  }

  let lookupKey = assetPath;
  if (assetPath.startsWith('/assets/aistudio/')) {
    lookupKey = assetPath.replace('/assets/aistudio/', '/src/assets/aistudio/');
  } else if (assetPath.startsWith('/assets/media/')) {
    lookupKey = assetPath.replace('/assets/media/', '/src/assets/aistudio/');
  } else if (!assetPath.startsWith('/src/assets/')) {
    lookupKey = `/src/assets/${assetPath.replace(/^\/+/, '')}`;
  }

  const loader = assetModules[lookupKey];
  if (!loader) return null;
  const mod = await loader();
  return mod.default;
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
