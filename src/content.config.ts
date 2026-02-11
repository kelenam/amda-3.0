import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders'; // Not available with legacy API

const promos = defineCollection({
  // Load data from anywhere!
    loader: async () => {
    const response = await fetch("https://cms-amda.frb.io/api/collections/promos/entries?limit=2");
    const data = await response.json();
    // Must return an array of entries with an id property, or an object with IDs as keys and entries as values
    return data.data.map((item) => ({
      id: item.slug,
      ...item,
    }));
  },
});

export const collections = { promos }