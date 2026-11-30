export default {
  layout: "entry.njk",
  kind: "essay",
  eleventyComputed: {
    permalink: (d) => (d.draft ? false : `/essays/${d.page.fileSlug}/`),
  },
};
