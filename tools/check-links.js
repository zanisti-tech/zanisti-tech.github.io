/* لینکەکانی کتێبخانە دەپشکنێت و library-status.json دەنووسێت.
   لە GitHub Actions کاتی بڵاوکردنەوە و مانگانە کار دەکات. */
const fs = require('fs');
const list = JSON.parse(fs.readFileSync('library.json', 'utf8'));

async function check(item) {
  try {
    const r = await fetch(item.url, { redirect: 'follow', signal: AbortSignal.timeout(15000), headers: { 'User-Agent': 'Mozilla/5.0 link-check' } });
    if (r.ok) return 'ok';
    if (r.status === 404 || r.status === 410) return 'broken';
  } catch (e) {
    if (e.cause && e.cause.code === 'ENOTFOUND') return 'broken';
  }
  return 'unknown'; /* ماڵپەڕەکە ڕێگەی پشکنینی نەدا */
}

Promise.all(list.map(async x => [x.url, await check(x)])).then(results => {
  const links = Object.fromEntries(results);
  fs.writeFileSync('library-status.json', JSON.stringify({ checked: new Date().toISOString().slice(0, 10), links }, null, 1));
  console.log(links);
});
