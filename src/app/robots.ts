// src/app/robots.ts
import { getRobotsTxt } from '@/lib/api'

export default async function robots() {
  const rules = await getRobotsTxt();

  return new Response(rules, {
    headers: {
      'Content-Type': 'text/plain',
    },
  });
}