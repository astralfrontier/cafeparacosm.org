import { getCollection, getEntry } from "astro:content";
import { ascend, descend, sortWith } from "ramda";
import siteConfig from "@/site-config.ts"

// Sort content by ID, e.g. game names
const sortByIdAscending = sortWith([ascend((i: any) => i.id)]);

// Sort blog posts, newest first
export const sortByDateDescending = sortWith([descend((i: any) => i.data.date.getTime())]);

export const sortByNameAscending = sortWith([ascend((i: any) => i.data.name)]);

export async function getBlog() {
    if (!siteConfig.blog?.enabled) {
        return [];
    }
    return sortByDateDescending(await getCollection("blog", ({data}) => data.draft != true));
}

const blog = siteConfig.blog?.enabled
    ? sortByDateDescending(await getCollection("blog", ({data}) => data.draft != true))
    : [];

export async function getBlogById(id: string) {
  const entry = await getEntry('blog', id);
  if (!entry) {
    throw new Error(`No blog entry with ID ${id}`)
  }
  return entry;
}

export async function getGames() {
  return sortByIdAscending(await getCollection("games"));
}