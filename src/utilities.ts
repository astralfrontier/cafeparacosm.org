import { getCollection, getEntry, type CollectionEntry } from 'astro:content';
import { ascend, descend, sortWith } from 'ramda';
import siteConfig from '@/site-config.ts';

// Sort content by ID, e.g. game names
const sortByIdAscending = sortWith([
  ascend((i: CollectionEntry<'games'>) => i.id),
]);

// Sort blog posts, newest first
const sortByDateDescending = sortWith([
  descend((i: CollectionEntry<'blog'>) => i.data.date.getTime()),
]);

// Sort tag names ascending by name
const sortByNameAscending = sortWith([
  ascend((i: CollectionEntry<'tags'>) => i.data.name),
]);

let blogPosts: CollectionEntry<'blog'>[];

let blogPostsByTag: Record<string, CollectionEntry<'blog'>[]> = {};

let games: CollectionEntry<'games'>[];

let tags: CollectionEntry<'tags'>[];

const hasTag = (tag: string) => (entry: CollectionEntry<'blog'>) =>
  entry.data.tags?.some((tagEntry) => tagEntry.id === tag);

// Return blog posts, newest first
export async function getBlog() {
  if (!siteConfig.blog?.enabled) {
    return [];
  } else if (blogPosts === undefined) {
    blogPosts = await sortByDateDescending(
      await getCollection('blog', ({ data }) => data.draft != true),
    );
  }
  return blogPosts;
}

export async function getBlogByTag(tag: string) {
  if (blogPostsByTag[tag] === undefined) {
    blogPostsByTag[tag] = (await getBlog()).filter(hasTag(tag));
  }
  return blogPostsByTag[tag];
}

export async function getBlogById(id: string) {
  const entry = await getEntry('blog', id);
  if (!entry || entry.data.draft) {
    throw new Error(`No blog entry with ID ${id}`);
  }
  return entry;
}

export async function getGames() {
  if (games === undefined) {
    games = sortByIdAscending(await getCollection('games'));
  }
  return games;
}

export async function getTags() {
  if (tags === undefined) {
    tags = sortByNameAscending(await getCollection('tags'));
  }
  return tags;
}
