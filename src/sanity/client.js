import sanityClient from '@sanity/client';
import { createImageUrlBuilder } from '@sanity/image-url';

// Use Vite env variables in the browser bundle. `process` is not defined in the browser,
// so switch to `import.meta.env`. Create a `.env` (or set env vars) with VITE_SANITY_PROJECT_ID.
const projectId = import.meta.env.VITE_SANITY_PROJECT_ID || 'yourProjectId';
const dataset = import.meta.env.VITE_SANITY_DATASET || 'production';
const token = import.meta.env.VITE_SANITY_TOKEN;

export const client = sanityClient({
  projectId,
  dataset,
  useCdn: true,
  apiVersion: '2024-01-01',
  // Only provide a token when present (server-side or secure env). Avoid bundling tokens into public client.
  token: token || undefined,
});

// Newer versions of `@sanity/image-url` export `createImageUrlBuilder`.
const builder = createImageUrlBuilder ? createImageUrlBuilder(client) : null;
export const urlFor = (source) => (builder ? builder.image(source) : '');

export default client;
