// scripts/generate-redirects.ts
import fs from 'fs';
import { createClient } from '@sanity/client';
import 'dotenv/config'; // Loads environment variables from .env file

// Define the shape of our redirect data
interface Redirect {
  source: string;
  destination: string;
  permanent: boolean;
}

// Ensure environment variables are loaded
if (!process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || !process.env.NEXT_PUBLIC_SANITY_DATASET) {
  throw new Error('Sanity project ID and dataset must be defined in .env file');
}

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
  useCdn: true,
  apiVersion: '2024-01-01',
});

async function generateRedirects() {
  const query = `*[_type == "redirect"]{source, destination, permanent}`;
  
  // Fetch the data with the correct type
  const redirects = await client.fetch<Redirect[]>(query);
  
  // Write the file
  fs.writeFileSync('./redirects.json', JSON.stringify(redirects, null, 2));
  
  console.log(`Generated ${redirects.length} redirects.`);
}

generateRedirects();