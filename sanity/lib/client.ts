import { createClient } from 'next-sanity'

import { apiVersion, dataset, projectId } from '../env'



export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: true, // Set to false if statically generating pages, using ISR or tag-based revalidation
})


export const sanityServerClient = createClient({
  projectId,
  dataset,
  apiVersion,
  token: process.env.SANITY_API_TOKEN, // ✅ write permission
  useCdn: false, // ❗ mutation ke liye false
});
