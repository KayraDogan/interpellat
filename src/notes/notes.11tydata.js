export default {
  layout: "entry.njk",
  kind: "note",
  eleventyComputed: {
    permalink: (d) => (d.draft ? false : `/notes/${new Date(d.page.date).toISOString().slice(0, 10)}-${d.page.fileSlug}/`),
    title: (d) => d.title || "Note, " + new Date(d.page.date).toLocaleDateString("en-US", { timeZone: "UTC", year: "numeric", month: "short", day: "numeric" }),
  },
};
