/* eslint-disable */
import { createWriteStream } from 'node:fs';
import { SitemapStream, streamToPromise } from 'sitemap';

export const APP_URL = 'https://rainne.netlify.app';

export const SPECIES = [
  'bufo-bufo',
  'rana-temporaria',
  'ichthyosaura-alpestris',
  'lissotriton-helveticus',
  'lissotriton-vulgaris',
  'triturus-cristatus',
  'pelophylax-lessonae',
  'salamandra-salamandra',
];

const generateSitemap = async () => {
  const links = [
    { url: '/', priority: 1.0 },
    { url: '/obs', priority: 1.0 },
    { url: '/learn', priority: 0.7 },
    { url: '/history', priority: 0.7 },
    { url: '/about', priority: 0.8 },
    ...SPECIES.map((species) => ({
      url: `/species/${species}`,
      priority: 0.7,
    })),
  ];

  const sitemapStream = new SitemapStream({ hostname: APP_URL });

  // Output the sitemap to a file

  const writeStream = createWriteStream('./public/sitemap.xml');
  sitemapStream.pipe(writeStream);

  links.forEach((link) => sitemapStream.write(link));
  sitemapStream.end();

  await streamToPromise(sitemapStream);
};

generateSitemap().catch((error) => {
  throw new Error(`Error generating sitemap: ${error}`);
});
