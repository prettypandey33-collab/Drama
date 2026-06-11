import { useEffect } from 'react';
import { Drama } from '../types';

interface SeoSnippetProps {
  title: string;
  description: string;
  drama?: Drama;
  type?: 'review' | 'website' | 'archive' | 'about' | 'contact';
  slug?: string;
}

export default function SeoSnippet({
  title,
  description,
  drama,
  type = 'website',
  slug = ''
}: SeoSnippetProps) {
  useEffect(() => {
    // 1. Update Document Title
    document.title = `${title} | Cute Drama`;

    // 2. Head Tags: Meta Description, OpenGraph, etc.
    let descMeta = document.querySelector('meta[name="description"]');
    if (!descMeta) {
      descMeta = document.createElement('meta');
      descMeta.setAttribute('name', 'description');
      document.head.appendChild(descMeta);
    }
    descMeta.setAttribute('content', description);

    // OpenGraph Title
    let ogTitle = document.querySelector('meta[property="og:title"]');
    if (!ogTitle) {
      ogTitle = document.createElement('meta');
      ogTitle.setAttribute('property', 'og:title');
      document.head.appendChild(ogTitle);
    }
    ogTitle.setAttribute('content', `${title} | Cute Drama`);

    // OpenGraph Description
    let ogDesc = document.querySelector('meta[property="og:description"]');
    if (!ogDesc) {
      ogDesc = document.createElement('meta');
      ogDesc.setAttribute('property', 'og:description');
      document.head.appendChild(ogDesc);
    }
    ogDesc.setAttribute('content', description);

    // OpenGraph Image
    let ogImg = document.querySelector('meta[property="og:image"]');
    if (!ogImg) {
      ogImg = document.createElement('meta');
      ogImg.setAttribute('property', 'og:image');
      document.head.appendChild(ogImg);
    }
    const defaultImg = 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=600';
    ogImg.setAttribute('content', drama ? drama.posterUrl : defaultImg);

    // OpenGraph URL
    let ogUrl = document.querySelector('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    const siteUrl = window.location.origin;
    ogUrl.setAttribute('content', slug ? `${siteUrl}/reviews/${slug}` : siteUrl);

    // 3. Structured Data JSON-LD
    const existingScript = document.getElementById('json-ld-schema');
    if (existingScript) {
      existingScript.remove();
    }

    const script = document.createElement('script');
    script.id = 'json-ld-schema';
    script.type = 'application/ld+json';

    let ldJson: any = {};

    if (type === 'review' && drama) {
      // Structured Data for Google Reviews with aggregateRating
      ldJson = {
        '@context': 'https://schema.org',
        '@type': 'Review',
        'itemReviewed': {
          '@type': 'Movie', // or CreativeWork/Series
          'name': drama.title || drama.id,
          'image': drama.posterUrl,
          'director': drama.director ? {
            '@type': 'Person',
            'name': drama.director
          } : undefined,
          'genre': drama.genres,
          'dateCreated': drama.year.toString()
        },
        'author': {
          '@type': 'Person',
          'name': drama.author.name
        },
        'reviewRating': {
          '@type': 'Rating',
          'ratingValue': drama.rating.toString(),
          'bestRating': '5',
          'worstRating': '1'
        },
        'publisher': {
          '@type': 'Organization',
          'name': 'Cute Drama',
          'logo': defaultImg
        },
        'datePublished': drama.publishedAt,
        'description': drama.excerpt,
        'headline': drama.title
      };
    } else if (type === 'archive') {
      ldJson = {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        'name': title,
        'description': description,
        'url': window.location.href
      };
    } else {
      // General Website Schema
      ldJson = {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        'name': 'Cute Drama',
        'url': siteUrl,
        'description': 'Your cozy corner for honest Asian drama reviews.',
        'potentialAction': {
          '@type': 'SearchAction',
          'target': `${siteUrl}?search={search_term_string}`,
          'query-input': 'required name=search_term_string'
        }
      };
    }

    script.textContent = JSON.stringify(ldJson);
    document.head.appendChild(script);

    // BreadcrumbList Schema on all pages
    const breadcrumbScriptId = 'json-ld-breadcrumb';
    const existingBreadcrumb = document.getElementById(breadcrumbScriptId);
    if (existingBreadcrumb) {
      existingBreadcrumb.remove();
    }

    const bScript = document.createElement('script');
    bScript.id = breadcrumbScriptId;
    bScript.type = 'application/ld+json';

    const items = [
      {
        '@type': 'ListItem',
        'position': 1,
        'name': 'Home',
        'item': siteUrl
      }
    ];

    if (slug) {
      items.push({
        '@type': 'ListItem',
        'position': 2,
        'name': drama ? drama.title : 'Review',
        'item': `${siteUrl}/reviews/${slug}`
      });
    } else if (title !== 'Home') {
      items.push({
        '@type': 'ListItem',
        'position': 2,
        'name': title,
        'item': window.location.href
      });
    }

    const breadcrumbLd = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      'itemListElement': items
    };

    bScript.textContent = JSON.stringify(breadcrumbLd);
    document.head.appendChild(bScript);

    return () => {
      // Clean up when unmounting
      const sc = document.getElementById('json-ld-schema');
      if (sc) sc.remove();
      const bc = document.getElementById(breadcrumbScriptId);
      if (bc) bc.remove();
    };
  }, [title, description, drama, type, slug]);

  return null;
}
