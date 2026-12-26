import { useEffect } from 'react';

const SITE = 'https://kid-spark.app';

function setTag(selector: string, create: () => HTMLElement, attr: string, value: string) {
  let el = document.head.querySelector(selector) as HTMLElement | null;
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

const meta = (attr: 'name' | 'property', key: string) => () => {
  const m = document.createElement('meta');
  m.setAttribute(attr, key);
  return m;
};

/**
 * Sets the browser tab title and the Google description for a page. (The canonical link is set by Canonical.tsx.)
 * (The same texts are also written into the static HTML by scripts/postbuild.mjs.)
 */
export default function usePageMeta(title: string, description: string, path: string) {
  useEffect(() => {
    const url = SITE + path;
    document.title = title;
    setTag('meta[name="description"]', meta('name', 'description'), 'content', description);
    setTag('meta[property="og:title"]', meta('property', 'og:title'), 'content', title);
    setTag('meta[property="og:description"]', meta('property', 'og:description'), 'content', description);
    setTag('meta[property="og:url"]', meta('property', 'og:url'), 'content', url);
    setTag('meta[name="twitter:title"]', meta('name', 'twitter:title'), 'content', title);
    setTag('meta[name="twitter:description"]', meta('name', 'twitter:description'), 'content', description);
  }, [title, description, path]);
}
