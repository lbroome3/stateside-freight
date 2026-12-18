// surrogatefunding.org (Lewis, 12/12: "change it all the way to surrogate funding").
// vercel.json is filesystem-first, so a rewrite there can never take "/" away from index.html (the freight
// home). This runs before the filesystem, on these three paths only, and only for the Foundation's host:
// its root serves the Foundation home, and robots/sitemap are its own. Every other host and path is untouched.
// llms.txt (Lewis, 12/17, via Muse: "good to have on ALL pages"): each host gets its own, so AI search tools are
// pointed at that site's pages. lewisbroome.com uses the root llms.txt as is.
export const config = { matcher: ["/", "/robots.txt", "/sitemap.xml", "/llms.txt"] };

const SF_HOSTS = new Set(["surrogatefunding.org", "www.surrogatefunding.org"]);
const SF_FILES = { "/": "/surrogate-funding.html", "/robots.txt": "/surrogate-funding/robots.txt", "/sitemap.xml": "/surrogate-funding/sitemap.xml", "/llms.txt": "/surrogate-funding/llms.txt" };
const TS_HOSTS = new Set(["trueshipping.us", "www.trueshipping.us"]);
const rewriteTo = (file, url) => new Response(null, { headers: { "x-middleware-rewrite": new URL(file, url).toString() } });

export default function middleware(request) {
  const url = new URL(request.url);
  if (TS_HOSTS.has(url.hostname) && url.pathname === "/llms.txt") return rewriteTo("/llms-trueshipping.txt", url);
  if (!SF_HOSTS.has(url.hostname)) return; // lewisbroome.com, trueshipping.us: carry on as before
  const file = SF_FILES[url.pathname];
  if (!file) return;
  // same as rewrite() from @vercel/functions, without adding a package to a no-build repo
  return rewriteTo(file, url);
}
