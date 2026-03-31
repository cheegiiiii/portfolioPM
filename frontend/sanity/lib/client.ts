import {createClient} from 'next-sanity'

export const client = createClient({
  projectId: '29dt7w4n',
  dataset: 'production',
  apiVersion: '2026-03-31',
  useCdn: true,
})