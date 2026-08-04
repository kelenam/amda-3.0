// src/lib/api.js
const CMS_BASE = "https://cms-amda.frb.io/api/";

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
		`collections/pages/entries?filter[uri]=${uri}&filter[published]=true`,
	);
	return data?.[0] ?? null;
}

// Note that query parameters must start with & and not ? 
export async function fetchCollection(collection, queryParams = "") {
	const data = await fetchCms(
		`collections/${collection}/entries?filter[published]=true${queryParams}`,
	);
	return data ?? null;
}

export async function fetchEntry(collection, slug, queryParams = "") {
	const data = await fetchCms(
		`collections/${collection}/entries?filter[published]=true&filter[slug]=${slug}${queryParams}`,
	);
	return data?.[0] ?? null;
}

export async function fetchTaxonomies(taxonomy, slug, queryParams = "") {
	const data = await fetchCms(
		`taxonomies/${taxonomy}/terms?filter[slug]=${slug}&filter[published]=true${queryParams}`,
	);
	return data ?? null;
}

export async function fetchTaxonomy(taxonomy, slug, queryParams = "") {
	const data = await fetchCms(
		`taxonomies/${taxonomy}/terms?filter[slug]=${slug}&filter[published]=true${queryParams}`,
	);
	return data?.[0] ?? null;
}
