// Loads case studies and write-ups. To add one, create a file; nothing else needs
// to be registered. The file name becomes the address.
//   src/content/case-studies/<slug>.js  ->  /work/<slug>
//   src/content/<slug>.md               ->  /writing/<slug>

// Drafts show while developing, or in a build made with VITE_SHOW_DRAFTS=true.
// Their text still ships inside the JavaScript, so keep private notes out.
const SHOW_DRAFTS =
  import.meta.env.DEV || import.meta.env.VITE_SHOW_DRAFTS === "true";

const isVisible = (item) => SHOW_DRAFTS || !item.draft;

const slugFrom = (path) => path.split("/").pop().replace(/\.(js|md)$/, "");

const caseStudyFiles = import.meta.glob("./case-studies/*.js", {
  eager: true,
  import: "default",
});

const postFiles = import.meta.glob("./*.md", {
  eager: true,
  query: "?raw",
  import: "default",
});

// Reads the `key: value` block between the --- lines at the top of a post.
const parsePost = (raw) => {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  const lines = match ? match[1].split(/\r?\n/) : [];
  const fields = Object.fromEntries(
    lines
      .filter((line) => line.includes(":"))
      .map((line) => {
        const colon = line.indexOf(":");
        const value = line.slice(colon + 1).trim().replace(/^(["'])(.*)\1$/, "$2");
        return [line.slice(0, colon).trim(), value];
      })
  );

  return {
    title: fields.title,
    summary: fields.summary,
    date: fields.date,
    draft: fields.draft === "true",
    body: match ? raw.slice(match[0].length) : raw,
  };
};

export const caseStudies = Object.entries(caseStudyFiles)
  .map(([path, study]) => ({ ...study, slug: slugFrom(path) }))
  .filter(isVisible)
  .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

// Newest first. Dates are written as YYYY-MM-DD.
export const posts = Object.entries(postFiles)
  .map(([path, raw]) => {
    const post = parsePost(raw);
    const slug = slugFrom(path);
    return { ...post, title: post.title || slug, slug };
  })
  .filter(isVisible)
  .sort((a, b) => (b.date || "").localeCompare(a.date || ""));

// "2026-01-31" -> "31 Jan 2026". Anything else is shown as written.
export const formatDate = (date) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date || "")) return date || "";
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
};
