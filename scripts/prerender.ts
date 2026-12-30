/**
 * SSG prerender script.
 *
 * Runs after `vite build` and `vite build --ssr`. For each route:
 *   1. Fetches data from Hygraph (server-side, API token never exposed)
 *   2. Renders the React component tree to an HTML string
 *   3. Injects the HTML + initial data into the index.html template
 *   4. Writes one HTML file per route to dist/client/
 *
 * Also writes /data/*.json files so client-side navigation can fetch
 * static data without calling Hygraph at runtime.
 */

import "dotenv/config";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { gql, GraphQLClient } from "graphql-request";
import { fetchPublicPlaylists } from "./spotify";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const distClient = path.join(root, "dist/client");
const distServer = path.join(root, "dist/server");

// The site is single-environment (Netlify only ever deploys this repo's
// `main` to production), so this is a fixed value rather than an env var.
const SITE_URL = "https://themindhopper.com";

// ---------------------------------------------------------------------------
// GraphQL queries
// ---------------------------------------------------------------------------

const GetAllPosts = gql`
  query Posts {
    posts {
      title
      content
      date
      description
      slug
      tags {
        ... on Tag {
          name
        }
      }
    }
  }
`;

const GetAllPoems = gql`
  query Poems {
    poems {
      name
      content
    }
  }
`;

const GetPostBySlug = gql`
  query MyQuery($slug: String!) {
    post(where: { slug: $slug }) {
      title
      content
      date
      description
      id
      slug
      tags {
        ... on Tag {
          id
          name
        }
      }
      coverImage {
        url
      }
      coverImageCredits
    }
  }
`;

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function getCmsClient() {
  const url = process.env.GRAPH_CMS_URL;
  const pat = process.env.GRAPH_CMS_PAT;
  if (!url) throw new Error("GRAPH_CMS_URL environment variable is not set");
  return new GraphQLClient(url, {
    headers: pat ? { Authorization: `Bearer ${pat}` } : {},
  });
}

function writeHtml(filePath: string, html: string) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, html, "utf-8");
}

function writeJson(filePath: string, data: unknown) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, JSON.stringify(data), "utf-8");
}

function buildHtml(
  template: string,
  appHtml: string,
  initialData: unknown,
): string {
  return template
    .replace("<!--app-html-->", appHtml)
    .replace(
      "<!--app-head-->",
      `<script>window.__INITIAL_DATA__ = ${JSON.stringify(initialData)}</script>`,
    );
}

function buildSitemap(urls: { loc: string; lastmod?: string }[]): string {
  const entries = urls
    .map(({ loc, lastmod }) =>
      [
        "  <url>",
        `    <loc>${SITE_URL}${loc}</loc>`,
        lastmod ? `    <lastmod>${lastmod}</lastmod>` : null,
        "  </url>",
      ]
        .filter(Boolean)
        .join("\n"),
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`;
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------

async function prerender() {
  const client = getCmsClient();
  const template = fs.readFileSync(
    path.join(distClient, "index.html"),
    "utf-8",
  );

  // Dynamically import the server bundle built by `vite build --ssr`
  const { render } = await import(path.join(distServer, "entry-server.js"));

  console.log("Fetching posts from Hygraph...");

  const postsData = await client.request<{ posts: unknown[] }>(GetAllPosts);

  // Write static JSON data file
  const dataDir = path.join(distClient, "data");
  writeJson(path.join(dataDir, "posts.json"), postsData);
  console.log("  Written: /data/posts.json");

  // Render / (home) — overwrites the SPA template, but the template was
  // already read into memory above.
  const homeHtml = render("/", postsData);
  writeHtml(
    path.join(distClient, "index.html"),
    buildHtml(template, homeHtml, postsData),
  );
  console.log("  Written: /index.html");

  console.log("Fetching poems from Hygraph...");

  const poemsData = await client.request<{ poems: unknown[] }>(GetAllPoems);

  writeJson(path.join(dataDir, "poems.json"), poemsData);
  console.log("  Written: /data/poems.json");

  const poemsHtml = render("/poems", poemsData);
  writeHtml(
    path.join(distClient, "poems/index.html"),
    buildHtml(template, poemsHtml, poemsData),
  );
  console.log("  Written: /poems/index.html");

  console.log("Fetching playlists from Spotify...");

  let playlists: Awaited<ReturnType<typeof fetchPublicPlaylists>> = [];
  try {
    playlists = await fetchPublicPlaylists();
  } catch (err) {
    // Playlists are a bonus page — don't fail the whole build (posts/poems)
    // over missing Spotify credentials or an API hiccup.
    console.warn(`  Skipping playlists: ${(err as Error).message}`);
  }

  const playlistsData = { playlists };
  writeJson(path.join(dataDir, "playlists.json"), playlistsData);
  console.log("  Written: /data/playlists.json");

  const playlistsHtml = render("/playlists", playlistsData);
  writeHtml(
    path.join(distClient, "playlists/index.html"),
    buildHtml(template, playlistsHtml, playlistsData),
  );
  console.log("  Written: /playlists/index.html");

  // AI Boredom's content lives in src/data/projects.ts, so there is no boot data.
  writeHtml(
    path.join(distClient, "ai-boredom/index.html"),
    buildHtml(template, render("/ai-boredom", {}), {}),
  );
  console.log("  Written: /ai-boredom/index.html");

  // Fetch and render each individual post under /post/:slug
  const allSlugs = postsData.posts.map((p: any) => p.slug);

  await Promise.all(
    allSlugs.map(async (slug: string) => {
      const postData = await client.request<{ post: unknown }>(GetPostBySlug, {
        slug,
      });
      writeJson(path.join(dataDir, `posts-${slug}.json`), postData);
      const postHtml = render(`/post/${slug}`, postData);
      writeHtml(
        path.join(distClient, `post/${slug}/index.html`),
        buildHtml(template, postHtml, postData),
      );
      console.log(`  Written: /post/${slug}/index.html`);
    }),
  );

  const mostRecentPostDate = [...postsData.posts]
    .map((p: any) => p.date as string)
    .sort()
    .at(-1);

  const sitemap = buildSitemap([
    { loc: "/", lastmod: mostRecentPostDate },
    ...postsData.posts.map((p: any) => ({
      loc: `/post/${p.slug}`,
      lastmod: p.date as string,
    })),
    { loc: "/poems" },
    { loc: "/playlists" },
    { loc: "/ai-boredom" },
  ]);
  fs.writeFileSync(path.join(distClient, "sitemap.xml"), sitemap, "utf-8");
  console.log("  Written: /sitemap.xml");

  console.log(`\nPrerender complete. ${allSlugs.length + 4} pages generated.`);
}

prerender().catch((err) => {
  console.error("Prerender failed:", err);
  process.exit(1);
});
