// Runs after `vite build`. Makes a ready-made HTML copy of the page shell for /games, /for-parents and /spark,
// with that page's own title, description, canonical link and a short text body. Google (and any crawler that does not
// run JavaScript) then sees the right content immediately. React replaces the text as soon as the app loads.
// It never fails the build: if something is missing it just prints a warning.
import fs from 'node:fs';
import path from 'node:path';

const SITE = 'https://kid-spark.app';
const DIST = path.resolve(process.argv[2] || 'dist');

// Keep these texts in step with the usePageMeta(...) line at the top of each page file.
const PAGES = [
  {
    path: '/games',
    title: 'KidSpark Games – Free Phonics, Math & Puzzle Games for Kids 6–8',
    description: 'Every game inside KidSpark: phonics, early math, memory, puzzles, colouring and music. Free learning games for kids aged 6–8. No ads.',
    h1: 'Every Game Inside KidSpark',
    body: 'Free learning games for kids aged 6–8: reading and phonics (Sounds, Rhyme Time, Build the Word, Sentence Builder), math (Count It, Number Bonds, Skip Counting, What Time Is It?, Count the Coins), brain games (Memory Match, Odd One Out, Jigsaw, Picture Sudoku), learn and explore topics, a coloring book, Creative Studio and music games. No ads.',
  },
  {
    path: '/for-parents',
    title: 'KidSpark for Parents – Free, Ad-Free Learning Games for Ages 6–8',
    description: "KidSpark is a free kids learning app with no ads and no data collection. See what children learn, how it works and answers to parents' questions.",
    h1: 'Safe, Free Learning Your Child Will Love',
    body: 'KidSpark turns early reading, math and thinking skills into short, colourful games for ages 6–8, with no ads and no data collection. Free to download on Google Play.',
  },
  {
    path: '/spark',
    title: 'Meet Spark – The Star Friend in the KidSpark Learning App',
    description: 'Meet Spark, the little star who cheers kids on in KidSpark, the free learning games app for ages 6–8.',
    h1: "Hi, I'm Spark!",
    body: "I'm the little star who lives inside KidSpark. I wave hello, cheer for every right answer and help whenever something is tricky. Come and learn, create and imagine with me!",
  },
];

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

const indexFile = path.join(DIST, 'index.html');
if (!fs.existsSync(indexFile)) {
  console.warn('[postbuild] ' + indexFile + ' not found, skipping.');
  process.exit(0);
}
const shell = fs.readFileSync(indexFile, 'utf8');

// The build is a single file with the JavaScript inline, so only touch the REAL </head> and the REAL <div id="root">
// (the ones around <body>), never look-alike text inside the script.
function bodyStart(html) {
  const i = html.search(/<body[\s>]/i);
  return i === -1 ? html.length : i;
}
function insertBeforeHeadEnd(html, text) {
  const i = html.lastIndexOf('</head>', bodyStart(html));
  return i === -1 ? html : html.slice(0, i) + text + html.slice(i);
}
function fillRoot(html, content) {
  const b = bodyStart(html);
  const tail = html.slice(b);
  const re = /<div id="root">\s*<\/div>/i;
  if (!re.test(tail)) return null;
  return html.slice(0, b) + tail.replace(re, () => '<div id="root">' + content + '</div>');
}

function setMetaTag(html, attr, key, value) {
  const re = new RegExp('<meta[^>]*' + attr + '=["\']' + key + '["\'][^>]*>', 'i');
  const tag = '<meta ' + attr + '="' + key + '" content="' + esc(value) + '" />';
  return re.test(html) ? html.replace(re, () => tag) : insertBeforeHeadEnd(html, '  ' + tag + '\n');
}

for (const pg of PAGES) {
  let html = shell;
  const url = SITE + pg.path;
  html = /<title>[\s\S]*?<\/title>/i.test(html)
    ? html.replace(/<title>[\s\S]*?<\/title>/i, () => '<title>' + esc(pg.title) + '</title>')
    : insertBeforeHeadEnd(html, '  <title>' + esc(pg.title) + '</title>\n');
  html = setMetaTag(html, 'name', 'description', pg.description);
  html = setMetaTag(html, 'property', 'og:title', pg.title);
  html = setMetaTag(html, 'property', 'og:description', pg.description);
  html = setMetaTag(html, 'property', 'og:url', url);
  html = setMetaTag(html, 'name', 'twitter:title', pg.title);
  html = setMetaTag(html, 'name', 'twitter:description', pg.description);
  const canon = '<link rel="canonical" href="' + url + '" />';
  html = /<link[^>]*rel=["']canonical["'][^>]*>/i.test(html)
    ? html.replace(/<link[^>]*rel=["']canonical["'][^>]*>/i, () => canon)
    : insertBeforeHeadEnd(html, '  ' + canon + '\n');

  const seed =
    '<main style="font-family:Nunito,sans-serif;max-width:720px;margin:0 auto;padding:24px">' +
    '<h1>' + esc(pg.h1) + '</h1><p>' + esc(pg.body) + '</p>' +
    '<p><a href="https://play.google.com/store/apps/details?id=com.kid_spark.app">Get KidSpark on Google Play</a></p>' +
    '<nav><a href="/">Home</a> · <a href="/games">Games</a> · <a href="/for-parents">For Parents</a> · <a href="/spark">Meet Spark</a> · <a href="/privacy-policy">Privacy Policy</a></nav></main>';
  const filled = fillRoot(html, seed);
  if (filled) {
    html = filled;
  } else {
    console.warn('[postbuild] <div id="root"></div> not found in index.html: ' + pg.path + ' gets the right title and description but no text body.');
  }

  const dir = path.join(DIST, pg.path);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), html);
  console.log('[postbuild] wrote ' + path.join(pg.path, 'index.html'));
}
