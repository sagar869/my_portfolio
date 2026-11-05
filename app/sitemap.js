import { selectedWorks } from '../data';

export const dynamic = 'force-static';

export default function sitemap() {
  const baseUrl = 'https://sagarsinghportfolio.netlify.app';
  const routes = [
    {
      url: baseUrl,
      lastModified: new Date().toISOString(),
      changeFrequency: 'weekly',
      priority: 1.0,
    },
  ];

  selectedWorks.forEach((_, idx) => {
    routes.push({
      url: `${baseUrl}/projects/${idx}`,
      lastModified: new Date().toISOString(),
      changeFrequency: 'monthly',
      priority: 0.8,
    });
  });

  return routes;
}
