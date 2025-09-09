// src/lib/api.ts
import { client } from './sanity.client'

export async function getHomepageData() {
  const query = `*[_type == "homepage"][0] {
    ...,
    "featuredJobs": featuredJobs[]->,
    "featuredPosts": featuredPosts[]->
  }`
  return await client.fetch(query)
}

export async function getAboutPageData() {
  const query = `*[_type == "aboutPage"][0] {
    ...,
    "teamMembers": teamMembers[]->
  }`;
  return await client.fetch(query);
}

export async function getContactPageData() {
  const query = `*[_type == "contactPage"][0]`;
  return await client.fetch(query);
}

export async function getEmployersPageData() {
  const query = `*[_type == "employersPage"][0]`;
  return await client.fetch(query);
}

export async function getJobSeekersPageData() {
  const query = `*[_type == "jobSeekersPage"][0] {
    ...,
    "successStories": successStories[]->
  }`;
  return await client.fetch(query);
}

export async function getAllServices() {
  const query = `*[_type == "service"]{
    title,
    "slug": slug.current,
    shortDescription
  }`
  return await client.fetch(query)
}

export async function getServiceBySlug(slug: string) {
  const query = `*[_type == "service" && slug.current == $slug][0]`
  return await client.fetch(query, { slug })
}

export async function getAllJobs() {
    const query = `*[_type == "job"]`
    return await client.fetch(query)
}

export async function getJobBySlug(slug: string) {
    const query = `*[_type == "job" && slug.current == $slug][0]`
    return await client.fetch(query, { slug })
}

export async function getAllBlogPosts() {
    const query = `*[_type == "blogPost"]`
    return await client.fetch(query)
}

export async function getBlogPostBySlug(slug: string) {
  const query = `*[_type == "blogPost" && slug.current == $slug][0] {
    ...,
    "author": author->,
    "relatedPosts": relatedPosts[]->{
      title,
      "slug": slug.current,
      category,
      readTime
    }
  }`;
  return await client.fetch(query, { slug });
}

export async function getBlogPageData() {
  const query = `*[_type == "blogPage"][0]`;
  return await client.fetch(query);
}

export async function getBlogPosts(filters: { category?: string; keyword?: string }) {
  let query = `*[_type == "blogPost"`;
  const params: { [key: string]: any } = {};
  
  let conditions = [];
  
  if (filters.category && filters.category !== 'All') {
    conditions.push(`category == $category`);
    params.category = filters.category;
  }
  if (filters.keyword) {
    conditions.push(`(title match $keyword || excerpt match $keyword)`);
    params.keyword = `*${filters.keyword}*`;
  }

  if (conditions.length > 0) {
    query += ` && (${conditions.join(' && ')})`;
  }

  query += `] | order(date desc) {..., "author": author->name}`; 
  
  return await client.fetch(query, params);
}

export async function getAllPostCategories() {
    const query = `array::unique(*[_type == "blogPost" && defined(category)].category)`;
    return await client.fetch(query);
}

export async function getHowToBySlug(slug: string) {
  const query = `*[_type == "howTo" && slug.current == $slug][0]`;
  return await client.fetch(query, { slug });
}

export async function getReviewBySlug(slug: string) {
  const query = `*[_type == "review" && slug.current == $slug][0]`;
  return await client.fetch(query, { slug });
}

export async function getRobotsTxt() {
  const query = `*[_type == "robots"][0].rules`;
  return await client.fetch(query);
}

export async function getSettingsData() {
  const query = `*[_type == "settings"][0]`;
  return await client.fetch(query);
}