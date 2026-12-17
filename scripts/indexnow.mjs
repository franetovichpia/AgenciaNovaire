// Avisa a Bing (y a los buscadores que usan IndexNow) que el sitio cambió,
// para que reindexe rápido. ChatGPT usa el índice de Bing para buscar.
// Uso, después de cada deploy importante:  npm run indexnow

const SITE = "https://www.studionovaire.com";
const KEY = "bb8f5e3620a50b61b55be6bf03470c48"; // también está en public/bb8f5e3620a50b61b55be6bf03470c48.txt

const sitemap = await fetch(`${SITE}/sitemap.xml`).then((r) => r.text());
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

const response = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({
    host: new URL(SITE).host,
    key: KEY,
    keyLocation: `${SITE}/${KEY}.txt`,
    urlList,
  }),
});

console.log(`IndexNow: ${response.status} — ${urlList.length} URLs enviadas`);
