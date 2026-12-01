import type { Metadata } from 'next';
import { business } from '../content/business';
import { absoluteUrl } from './paths';
import { site } from './site';

export function pageMetadata(path: string, description: string, title?: string): Metadata {
  const url = absoluteUrl(path);
  const socialTitle = title ? `${title} — ${business.name}` : business.name;
  const images = site.url ? [{
    url: `${site.url}/og.png`,
    width: 1200,
    height: 630,
    alt: `${business.wordmark}. Speech therapy from first words to fresh starts.`,
  }] : undefined;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: 'website', siteName: business.name, title: socialTitle, description, url, images },
    twitter: { card: 'summary_large_image', title: socialTitle, description, images: images?.map(image => image.url) },
  };
}
