import { PlaceHolderImages as AppPlaceholders } from '@/app/lib/placeholder-images';

export type ImagePlaceholder = {
  id: string;
  description: string;
  imageUrl: string;
  imageHint: string;
};

export const PlaceHolderImages = AppPlaceholders;
