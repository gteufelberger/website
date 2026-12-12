import { getCollection } from "astro:content";

export const getBlogPosts = async () => {
  const posts = (await getCollection("blog")).sort(
    (a: any, b: any) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
  );

  return posts;
};

// Get projects sorted by publication date
export const getProjects = async () => {
  const posts = (await getCollection("projects")).sort(
    (a: any, b: any) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
  );

  return posts;
};

// Render changelog as list
export function renderChangelog(changelog: Record<string, string>): string {
  let result = "";
  // Key should be date and value the description of the change
  for (const key of Object.keys(changelog)) {
    result += `${key}: ${changelog[key]}\n`;
  }
  return result;
}
