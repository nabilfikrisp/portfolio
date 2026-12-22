/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: "https://nabilfikrisp.pages.dev",
  // Routes are read from the Next.js static export in `out/`.
  output: "export",
  outDir: "out",
  generateRobotsTxt: true,
  robotsTxtOptions: {
    policies: [{ userAgent: "*", allow: "/" }],
  },
  sitemapSize: 5000,
  // `404.html` and `_not-found.html` are pages but not public URLs.
  exclude: ["/404", "/_not-found"],
  transform: async (config, path) => {
    if (path === "/blogs") {
      return { loc: path, priority: 1.0, changefreq: "weekly" };
    }
    return { loc: path, priority: 0.7 };
  },
};
