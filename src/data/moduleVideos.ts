import catalog from './moduleVideos.json';

export interface ModuleVideo {
  title: string;
  duration?: string;
}

const publishedVideos: Readonly<Partial<Record<number, ModuleVideo>>> = catalog;

export function getModuleVideo(moduleId: number) {
  const entry = publishedVideos[moduleId];
  if (!entry) return undefined;

  const path = `${import.meta.env.BASE_URL}videos/python-${String(moduleId).padStart(2, '0')}`;
  return { ...entry, src: `${path}.mp4`, poster: `${path}.webp` };
}
