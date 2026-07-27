import rss from "@astrojs/rss";
import { getCollection } from "astro:content";
import type { APIContext } from "astro";

export async function GET(context: APIContext) {
  const posts = (await getCollection("blog"))
    .filter((p) => !p.data.draft)
    .sort(
      (a, b) =>
        b.data.publishDate.getTime() - a.data.publishDate.getTime()
    );

  return rss({
    title: "SuperSpeech Blog",
    description:
      "Guides, comparisons, and tips for voice dictation on Mac.",
    site: context.site!.toString(),
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.publishDate,
      link: `/blog/${post.id}`,
    })),
  });
}
