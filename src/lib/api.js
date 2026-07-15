// src/lib/api.js
const CMS_BASE = 'https://cms-amda.frb.io/api/';

export async function fetchCms(endpoint) {
  const res = await fetch(CMS_BASE + endpoint, {
    signal: AbortSignal.timeout(6000),
  });
  if (!res.ok) throw new Error(`CMS fetch failed: ${res.status}`);
  const json = await res.json();
  return json.data;
}

// Convenience helpers matching your PageController patterns:
export async function fetchPage(uri) {
  const data = await fetchCms(
    `collections/pages/entries?filter[uri]=${uri}&filter[published]=true`
  );
  return data?.[0] ?? null;
}

export async function fetchEntry(collection, slug) {
  const data = await fetchCms(
    `collections/${collection}/entries?filter[slug]=${slug}`
  );
  return data?.[0] ?? null;
}