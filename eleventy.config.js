import { feedPlugin } from "@11ty/eleventy-plugin-rss";

const published = (p) => !p.data.draft;
const newestFirst = (a, b) => b.date - a.date;

export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy("src/media");

  eleventyConfig.addCollection("essays", (c) =>
    c.getFilteredByGlob("src/essays/*.md").filter(published).sort(newestFirst));
  eleventyConfig.addCollection("notes", (c) =>
    c.getFilteredByGlob("src/notes/*.md").filter(published).sort(newestFirst));
  eleventyConfig.addCollection("stream", (c) =>
    c.getFilteredByGlob(["src/essays/*.md", "src/notes/*.md"]).filter(published).sort(newestFirst));

  const fmt = (d, opts) => new Date(d).toLocaleDateString("en-US", { timeZone: "UTC", ...opts });
  eleventyConfig.addFilter("readable", (d) => fmt(d, { year: "numeric", month: "long", day: "numeric" }));
  eleventyConfig.addFilter("short", (d) => fmt(d, { year: "numeric", month: "short", day: "numeric" }));
  eleventyConfig.addFilter("iso", (d) => new Date(d).toISOString().slice(0, 10));

  eleventyConfig.addPlugin(feedPlugin, {
    type: "atom",
    outputPath: "/feed.xml",
    collection: { name: "stream", limit: 30 },
    metadata: {
      language: "en",
      title: "interpellat",
      subtitle: "Essays and notes by Kayra",
      base: "https://interpellat.com/",
      author: { name: "Kayra" },
    },
  });

  return {
    dir: { input: "src", output: "_site" },
    markdownTemplateEngine: "njk",
  };
}
