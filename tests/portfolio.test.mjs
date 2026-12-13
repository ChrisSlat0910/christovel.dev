import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import { test } from 'node:test';

const home = await readFile('.next/server/app/index.html', 'utf8');
const manifest = JSON.parse(await readFile('.next/prerender-manifest.json', 'utf8'));

test('home exposes direct contact, the CV, and a skip link', async () => {
  assert.match(home, /href="mailto:chrisslat9@gmail\.com"/);
  assert.doesNotMatch(home, /Message Sent!|href="#"/);
  assert.match(home, /href="#main-content"/);
  for (const section of ['home', 'about']) {
    const markup = home.split('<section id="' + section + '"')[1]?.split('</section>')[0];
    assert.ok(markup?.includes('hero-christovel.webp'));
  }
  const cv = await readFile('public/Christovel_Clever_Slat_Frontend_CV.pdf');
  assert.equal(cv.subarray(0, 5).toString(), '%PDF-');
});

test('skills bento links to the work that supports each capability', () => {
  const skills = home.match(/<section id="experience".*?<\/section>/s)?.[0];
  assert.ok(skills);
  assert.match(skills, /data-layout="skills-bento"/);
  assert.match(skills, /Project stack/);
  for (const slug of ['aegis', 'mylikupang', 'vendly', 'spiritkawanua']) {
    assert.ok(skills.includes('href="/projects/' + slug + '"'));
  }
});

for (const [slug, title, thumbnail] of [
  ['klinikku', 'Klinikku', 'klinikku-thumb.webp'],
  ['vendly', 'Vendly', 'vendly-thumb.webp'],
  ['aegis', 'Aegis', 'aegis-thumb.webp'],
  ['mylikupang', 'MyLikupang.com', 'MyLikupang_1-thumb.webp'],
  ['spiritkawanua', 'SpiritKawanua News App', 'Spirit_1-thumb.webp'],
]) {
  test(slug + ' has a static case study and a lightweight WebP thumbnail', async () => {
    const path = '/projects/' + slug;
    assert.ok(home.includes('href="' + path + '"'));
    assert.ok(home.includes('data-project-preview="' + slug + '"'));
    assert.ok(manifest.routes[path]);

    const html = await readFile('.next/server/app' + path + '.html', 'utf8');
    assert.ok(html.includes(title));
    if (slug !== 'spiritkawanua') {
      assert.match(html, /Project scope/);
      assert.match(html, /Implementation decision/);
      assert.match(html, /What shipped/);
    }
    if (slug === 'klinikku') {
      assert.ok(html.includes('href="https://klinikku-portfolio.vercel.app/preview"'));
      assert.ok(html.includes('href="https://github.com/ChrisSlat0910/klinikku"'));
      for (const view of ['queue', 'clinical', 'pharmacy', 'platform']) {
        assert.ok(html.includes('href="/images/klinikku-' + view + '.webp"'));
      }
    }
    if (slug === 'mylikupang') {
      assert.doesNotMatch(html, /href="https:\/\/mylikupang\.com/);
    }
    assert.match(html, /href="\/#work"/);
    if (process.env.SITE_URL) {
      assert.ok(html.includes('href="' + new URL(path, process.env.SITE_URL).href + '"'));
      assert.match(html, /property="og:image"/);
    }

    const coverPath = 'public/images/' + thumbnail;
    const cover = await readFile(coverPath);
    assert.equal(cover.subarray(8, 12).toString(), 'WEBP');
    assert.ok((await stat(coverPath)).size < 200_000);
  });
}

test('the production build disables fallback rendering for unknown project paths', () => {
  assert.equal(manifest.dynamicRoutes['/projects/[slug]'].fallback, false);
});
