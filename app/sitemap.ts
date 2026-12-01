import type { MetadataRoute } from 'next';
import { posts } from '../components/blog/posts';
import { guides } from '../components/learn/guides';
import { tools } from '../components/tools/tool-list';
import { updatePath, updates } from '../components/algo/updates';
import { newsMeta, newsUpdated, publishedOn } from '../components/news/news-meta';
import { isReleased, modules } from '../components/course/local-seo-modules';

const base = 'https://searchenginexperts.com';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${base}/`, changeFrequency: 'monthly', priority: 1 },
    ...[
      'ai-seo-services',
      'local-seo-services',
      'gmb-optimization-services',
      'ecommerce-seo-services',
      'backlinks-digital-pr-services',
      'seo-content-writing-services',
    ].map(slug => ({ url: `${base}/${slug}`, changeFrequency: 'monthly' as const, priority: 0.9 })),
    { url: `${base}/arslan-tariq`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/saboor-nasir`, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${base}/local-seo-course`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/ecommerce-seo-course`, changeFrequency: 'monthly', priority: 0.8 },
    ...modules.filter((_, i) => isReleased(i)).map(m => ({ url: `${base}/local-seo-course/${m.slug}`, changeFrequency: 'monthly' as const, priority: 0.6 })),
    { url: `${base}/learn-seo`, changeFrequency: 'monthly', priority: 0.8 },
    ...guides.map(g => ({ url: `${base}/learn-seo/${g.slug}`, lastModified: g.modified, changeFrequency: 'monthly' as const, priority: 0.8 })),
    { url: `${base}/seo-tools`, changeFrequency: 'monthly', priority: 0.8 },
    ...tools.map(t => ({ url: `${base}/seo-tools/${t.slug}`, changeFrequency: 'monthly' as const, priority: 0.8 })),
    { url: `${base}/google-algorithm-updates`, lastModified: '2026-11-27', changeFrequency: 'weekly', priority: 0.8 },
    ...updates.map(u => ({ url: `${base}${updatePath(u)}`, lastModified: '2026-11-27', changeFrequency: (u.date >= '2026-01-01' ? 'weekly' : 'yearly') as 'weekly' | 'yearly', priority: u.date >= '2025-01-01' ? 0.7 : 0.5 })),
    { url: `${base}/seo-news`, lastModified: newsUpdated, changeFrequency: 'daily', priority: 0.8 },
    ...newsMeta.map(m => ({ url: `${base}/seo-news/${m.slug}`, lastModified: m.modified ?? publishedOn(m), changeFrequency: 'monthly' as const, priority: 0.6 })),
    { url: `${base}/blog`, changeFrequency: 'weekly', priority: 0.7 },
    ...posts.map(p => ({ url: `${base}/blog/${p.slug}`, lastModified: p.modified, changeFrequency: 'monthly' as const, priority: 0.7 })),
  ];
}
