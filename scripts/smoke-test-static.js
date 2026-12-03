// Smoke tests over generated HTML. Keep quality checks independent of the React runtime.
import { readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const cases = [
  { path: 'index.html', required: ['共通テストの大問別得点率・年度比較', '大問別得点率・正答率', '23.79', '31.67', '/common-test-2026-analysis', '/common-test-2025-analysis'] },
  { path: 'sources/index.html', required: ['設問別分析', 'www.dnc.ac.jp', '問題・解答・音源の出典'] },
  { path: 'contact/index.html', required: ['loading_0318','github.com/Logsteela/Kyotsu/issues/new','年度'] },
  { path: 'terms/index.html', required: ['免責事項','得点率','お問い合わせ'] },
  { path: 'common-test-2026-analysis/index.html', required: ['23科目', '大問', '国語', '地学', '数学Ⅰ'] },
  { path: 'test/2026_国語_本試験問題_訂正付.pdf/index.html', required: ['国語', '45.68', '160点以上', '2025', '大問別得点率・出題分析と問題PDF', '東進：難化', 'Ｚ会難度'] },
  { path: 'test/2025_国語_本試験問題.pdf/index.html', required: ['2025年度本試験・大問別', '66.74', '57.42', 'Ｚ会難度'] },
  { path: 'test/2024_国語_本試験問題.pdf/index.html', required: ['2024年度本試験・大問別の出題・難度', '小説「桟橋」', 'Ｚ会難度'] },
  { path: 'test/2023_国語_本試験問題.pdf/index.html', required: ['2023年度本試験・大問別の出題・難度', '小説「飢えの季節」', 'Ｚ会難度'] },
  { path: 'test/2022_国語_本試験問題.pdf/index.html', required: ['2022年度本試験・大問別の出題・難度', '小説「庭の男」', 'Ｚ会難度'] },
  { path: 'test/2021_国語_本試験問題.pdf/index.html', required: ['2021年度第1日程・大問別の出題・難度', '羽織と時計', 'Ｚ会難度'] },
  { path: 'test/2021_物理_本試験問題.pdf/index.html', required: ['2021年度第1日程・大問別の出題・難度', 'ダイヤモンド', 'Ｚ会難度'] },
  { path: 'test/2022_物理_本試験問題.pdf/index.html', required: ['2022年度本試験・大問別の出題・難度', 'コイル', 'Ｚ会難度'] },
  { path: 'test/2022_日本史B_本試験問題.pdf/index.html', required: ['2022年度本試験・大問別の出題・難度', '日本とハワイ', 'Ｚ会難度'] },
  { path: 'test/2022_地理B_本試験問題.pdf/index.html', required: ['2022年度本試験・大問別の出題・難度', '苫小牧', 'Ｚ会難度'] },
  { path: 'test/2022_地学基礎_本試験問題.pdf/index.html', required: ['2022年度本試験・大問別の出題・難度', '梅雨期', 'Ｚ会難度'] },
  { path: 'test/2023_物理_本試験問題.pdf/index.html', required: ['2023年度本試験・大問別の出題・難度', 'コンデンサー容量', 'Ｚ会難度'] },
  { path: 'test/2023_日本史B_本試験問題.pdf/index.html', required: ['2023年度本試験・大問別の出題・難度', '陰陽道', 'Ｚ会難度'] },
  { path: 'test/2023_世界史B_本試験問題.pdf/index.html', required: ['2023年度本試験・大問別の出題・難度', '歴史の中の女性', 'Ｚ会難度'] },
  { path: 'test/2023_化学基礎_本試験問題.pdf/index.html', required: ['2023年度本試験・大問別の出題・難度', '沈殿滴定', 'Ｚ会難度'] },
  { path: 'test/2024_物理_本試験問題.pdf/index.html', required: ['2024年度本試験・大問別の出題・難度', 'ペットボトルロケット', 'Ｚ会難度'] },
  { path: 'test/2024_日本史B_本試験問題.pdf/index.html', required: ['2024年度本試験・大問別の出題・難度','印刷の歴史','Ｚ会難度'] },
  { path: 'test/2024_地理B_本試験問題.pdf/index.html', required: ['2024年度本試験・大問別の出題・難度','石見地方','Ｚ会難度'] },
  { path: 'test/2024_地学基礎_本試験問題.pdf/index.html', required: ['2024年度本試験・大問別の出題・難度','台風と海洋','Ｚ会難度'] },
  { path: 'test/2025_数学IA_本試験問題.pdf/index.html', required: ['2025年度本試験・大問別', '62.06', '58.54'] },
  { path: 'test/2026_数学IA_本試験問題.pdf/index.html', required: ['2025年度との大問別得点率比較', '20.29', '21.65'] },
  { path: 'test/2026_数学IIBC_本試験問題.pdf/index.html', required: ['116点', '選択', '第5問', '36.95'] },
  { path: 'test/2025_数学IIBC_本試験問題.pdf/index.html', required: ['2025年度本試験・大問別', '36.95', '選択問題'] },
  { path: 'test/2025_物理_本試験問題.pdf/index.html', required: ['2025年度本試験・大問別', '52.59'] },
  { path: 'test/2025_生物_本試験問題.pdf/index.html', required: ['2025年度本試験・大問別', '34.53', '配点'] },
  { path: 'test/2026_物理_本試験問題.pdf/index.html', required: ['2025年度との大問別得点率比較', '22.60'] },
  { path: 'test/2026_物理基礎_本試験問題.pdf/index.html', required: ['2025年度との大問別得点率比較', '32.25'] },
  { path: 'test/2025_情報I_本試験問題.pdf/index.html', required: ['2025年度本試験・大問別', '76.11'] },
  { path: 'test/2026_情報I_本試験問題.pdf/index.html', required: ['2025年度との大問別得点率比較', '24.94'] },
  { path: 'test/2025_英語L_本試験問題.pdf/index.html', required: ['2025年度本試験・大問別', '85.00'] },
  { path: 'test/2025_英語R_本試験問題.pdf/index.html', required: ['2025年度本試験・大問別', '41.59'] },
  { path: 'test/2025_地理総合地理探究_本試験問題.pdf/index.html', required: ['2025年度本試験・大問別', '67.63', 'インド洋'] },
  { path: 'test/2025_地理総合_本試験問題.pdf/index.html', required: ['2025年度・大問別の出題内容', '東三河', '食品ロス'] },
  { path: 'test/2025_歴史総合_本試験問題.pdf/index.html', required: ['2025年度・大問別の出題内容', '装いの歴史', '歴史上の境界'] },
  { path: 'test/2025_公共_本試験問題.pdf/index.html', required: ['2025年度・大問別の出題内容', '男女共同参画', '為替'] },
  { path: 'test/2025_ドイツ語_本試験問題.pdf/index.html', required: ['問題評価', '水と人体', '色彩象徴'] },
  { path: 'test/2025_フランス語_本試験問題.pdf/index.html', required: ['問題評価', 'リエゾン', '語句整序'] },
  { path: 'test/2025_中国語_本試験問題.pdf/index.html', required: ['問題評価', '森林', '祖父'] },
  { path: 'test/2025_韓国語_本試験問題.pdf/index.html', required: ['問題評価', 'ラジオ', '観光'] },
  { path: 'test/2025_歴史総合世界史探究_本試験問題.pdf/index.html', required: ['2025年度本試験・大問別', '76.16'] },
  { path: 'test/2025_公共政治経済_本試験問題.pdf/index.html', required: ['2025年度本試験・大問別', '70.72'] },
  { path: 'test/2026_英語R_本試験問題.pdf/index.html', required: ['2025年度との大問別得点率比較', '14.61'] },
  { path: 'test/2026_地学_本試験問題.pdf/index.html', required: ['地球の変遷', '40.07', '大問'] },
  { path: 'test/2026_地理総合_本試験問題.pdf/index.html', required: ['地理総合', '50点', '得点率'] },
  { path: 'test/2026_公共_本試験問題.pdf/index.html', required: ['公共', '社会保障', '50点'] },
  { path: 'test/2026_歴史総合日本史探究_本試験問題.pdf/index.html', required: ['80点以上', '17.79', '78点'] },
  { path: 'test/2026_地理総合地理探究_本試験問題.pdf/index.html', required: ['80点以上', '13.51', '76点'] },
  { path: 'test/2026_公共政治経済_本試験問題.pdf/index.html', required: ['80点以上', '20.38', '80点'] },
  { path: 'test/2026_ドイツ語_本試験問題.pdf/index.html', required: ['第4問', '金継ぎ', '問題評価'] },
  { path: 'test/2026_フランス語_本試験問題.pdf/index.html', required: ['第7問', '市民農園', '問題評価'] },
  { path: 'test/2026_中国語_本試験問題.pdf/index.html', required: ['第5問', 'フィンランド', '問題評価'] },
  { path: 'test/2026_韓国語_本試験問題.pdf/index.html', required: ['第4問', '気候美食', '問題評価'] },
];
const errors = [];
let checked = 0;
for (const target of cases) {
  const filepath = join(dist, target.path);
  if (!existsSync(filepath)) { errors.push('Missing page ' + target.path); continue; }
  const html = readFileSync(filepath, 'utf8');
  checked++;
  for (const phrase of target.required) {
    if (!html.includes(phrase)) errors.push(target.path + ': missing ' + phrase);
  }
}
// All 2026 main-exam subjects must have substantive, crawler-visible editorial content.
const tsvSource = readFileSync(join(root, 'src/app/data/testDatabase.ts'), 'utf8');
const tsvBlock = tsvSource.match(/const DATABASE_TSV = `\n([\s\S]*?)\n`/);
if (!tsvBlock) throw new Error('Database TSV unavailable');
const main2026 = tsvBlock[1].split('\n').map(line => line.split('\t'))
  .filter(row => row[0] === '2026' && row[1] === 'main');
const qualitative = new Set(['ドイツ語','フランス語','中国語','韓国語']);
if (main2026.length !== 27) errors.push('Unexpected 2026 main-exam count: ' + main2026.length);
let examined2026 = 0;
for (const record of main2026) {
  const subject = record[2];
  const file = join(dist, 'test', record[3], 'index.html');
  if (!existsSync(file)) { errors.push('Missing 2026 main-exam HTML: ' + subject); continue; }
  examined2026++;
  const html = readFileSync(file, 'utf8');
  const expected = qualitative.has(subject) ? '本試験の出題・問題評価' : '本試験の大問別得点率・正答率';
  if (!html.includes(expected)) errors.push(subject + ': generated HTML lacks verified analysis (' + expected + ')');
  if (!html.includes('試験情報')) errors.push(subject + ': generated HTML lacks exam metadata');
}
console.log('Exam analysis pages checked:', examined2026, '/', main2026.length);
const sitemap = join(root, 'public/sitemap.xml');
if (existsSync(sitemap)) {
  const xml = readFileSync(sitemap, 'utf8');
  for (const phrase of ['/common-test-2026-analysis', '/sources', '/common-test-changes', '/test/2026_']) {
    if (!xml.includes(phrase)) errors.push('sitemap lacks ' + phrase);
  }
} else {
  errors.push('sitemap.xml was not generated');
}
// Publication readiness: every footer link must lead to a generated page.
const rootSource = readFileSync(join(root, 'src/app/pages/Root.tsx'), 'utf8');
const footer = rootSource.split('<footer')[1]?.split('</footer>')[0] ?? '';
const footerRoutes = [...footer.matchAll(/<Link to="(\/[^"]+)"/g)].map(m => m[1]);
if (footerRoutes.length < 8) errors.push('Footer links could not be checked');
for (const route of footerRoutes) {
  const htmlPath = join(dist, route.slice(1), 'index.html');
  if (!existsSync(htmlPath)) errors.push('Broken footer navigation: ' + route);
}
const detailSource = readFileSync(join(root, 'src/app/pages/TestDetailPage.tsx'), 'utf8');
const newerIndex = detailSource.indexOf('if (newer) related.push(');
const olderIndex = detailSource.indexOf('if (older) related.push(');
if (newerIndex < 0 || olderIndex < 0 || newerIndex >= olderIndex) {
  errors.push('Same-subject navigation must show next year on left and previous year on right');
}
// A thin archive/navigation page must not load AdSense scripts.
// These pages still remain indexable and keep their primary PDF links.
const withAds = [
  'index.html',
  'common-test-2026-analysis/index.html',
  'common-test-2025-analysis/index.html',
  'test/2026_国語_本試験問題_訂正付.pdf/index.html',
];
const withoutAds = [
  'overview/index.html', 'archives/index.html', 'privacy/index.html', 'contact/index.html', 'terms/index.html',
  'year/2026/index.html', 'subject/kokugo/index.html',
  'test/2026_国語_追試験問題.pdf/index.html',
];
for (const path of withAds) {
  const file = join(dist, path);
  if (!existsSync(file)) { errors.push('AdSense eligible HTML missing: '+path); continue; }
  if (!readFileSync(file, 'utf8').includes('adsbygoogle.js')) errors.push('AdSense code missing on editorial page: '+path);
}
for (const path of withoutAds) {
  const file = join(dist, path);
  if (!existsSync(file)) { errors.push('Unmonetized archive HTML missing: '+path); continue; }
  if (readFileSync(file, 'utf8').includes('adsbygoogle.js')) errors.push('AdSense code found on unreviewed archive/navigation page: '+path);
}
// Reject generic filler previously duplicated across thousands of exam pages.
for (const route of ['index.html','common-test-2026-analysis/index.html',
    'test/2026_国語_本試験問題_訂正付.pdf/index.html',
    'test/2026_物理_本試験問題.pdf/index.html']) {
  const html = readFileSync(join(dist, route), 'utf8');
  for (const phrase of [
    '数値はサイトの試験情報データベースに基づきます',
    '（問題の難しさを数値化した値ではありません）',
    '実際の受験者の成績から、大問の得点率と正答率を比較しました',
    '得点率だけで難易度を判断するものではありません',
  ]) {
    if (html.includes(phrase)) errors.push(route + ': redundant explanation remains: ' + phrase);
  }
}

// Every registered exam must have an individual page and appear in the sitemap.
const xml = readFileSync(join(root,'public/sitemap.xml'),'utf8');
const registeredPdfs = new Set(tsvBlock[1].split('\n').map(line => line.split('\t')[3]).filter(Boolean));
const sitemapPdfs = new Set([...xml.matchAll(/<loc>https:\/\/kyotsu\.org\/test\/([^<]+)<\/loc>/g)]
  .map(([, path]) => decodeURIComponent(path)));
for (const pdf of registeredPdfs) {
  if (!existsSync(join(dist, 'test', pdf, 'index.html'))) errors.push('Missing exam detail HTML: ' + pdf);
  if (!sitemapPdfs.has(pdf)) errors.push('Missing exam detail in sitemap: ' + pdf);
}
const archiveHtml = readFileSync(join(dist, 'year/2020/index.html'),'utf8');
if (!archiveHtml.includes('href="/test/2020_')) errors.push('Center Test archive lost its exam detail links');
const commonYearHtml = readFileSync(join(dist, 'year/2026/index.html'),'utf8');
if (!commonYearHtml.includes('href="/test/2026_')) errors.push('Common Test archive lost individual page links');

const packLink = 'https://www.amazon.co.jp/dp/477723116X/ref=nosim?tag=galaxyafi-22';
const kindleLink = 'https://www.amazon.co.jp/kindle-dbs/hz/signup?tag=galaxyafi-22';
const bookLink = asin => `https://www.amazon.co.jp/dp/${asin}/ref=nosim?tag=galaxyafi-22`;
for (const [path, links] of [
  ['index.html', [packLink, kindleLink]],
  ['guide/index.html', [kindleLink]],
  ['year/2026/index.html', [packLink]],
  ['subject/eigo-reading/index.html', [bookLink('4890859993')]],
  ['subject/eigo-listening/index.html', [bookLink('4890859985')]],
  ['subject/math1/index.html', [bookLink('4796165045')]],
  ['subject/math2/index.html', [bookLink('4796165053')]],
  ['subject/kokugo/index.html', [bookLink('4865317309')]],
  ['subject/rika/index.html', ['4865317333', '4865317341', '486531735X', '477723116X'].map(bookLink)],
  ['subject/rika-kiso/index.html', ['479616507X', '4796165088', '4796165096', '479616510X'].map(bookLink)],
  ['subject/shakai/index.html', ['4796165142', '4865317368', '4865317376', '4796165177', '4796165185'].map(bookLink)],
  ['subject/joho/index.html', [bookLink('4796165193')]],
  ['test/2026_国語_本試験問題_訂正付.pdf/index.html', [bookLink('4865317309')]],
  ['test/2026_化学_本試験問題_訂正付.pdf/index.html', [bookLink('4865317341')]],
  ['test/2025_英語R_本試験問題.pdf/index.html', [bookLink('4890859993')]],
  ['test/2026_ドイツ語_本試験問題.pdf/index.html', []],
  ['year/2020/index.html', []],
  ['test/2020_国語_本試験問題.pdf/index.html', []],
]) {
  const html = readFileSync(join(dist, path), 'utf8');
  const actualLinks = [...html.matchAll(/<a rel="sponsored" href="(https:\/\/www\.amazon\.co\.jp\/[^"\s]+)"/g)]
    .map(([, url]) => url);
  if (JSON.stringify(actualLinks) !== JSON.stringify(links)) errors.push('Unexpected Amazon offers: ' + path);
  if (links.length > 0 && !html.includes('Amazonのアソシエイトとして')) errors.push('Missing affiliate disclosure: ' + path);
  if (links.includes(kindleLink) && !html.includes('体験終了後は有料で自動更新')) errors.push('Missing trial terms: ' + path);
  if (path.startsWith('test/') && links.length > 0) {
    const offer = html.indexOf('data-subject-practice');
    const viewing = html.indexOf('<h2>閲覧</h2>');
    if (offer < 0 || viewing < 0 || offer >= viewing) errors.push('Practice offer must precede viewing controls: ' + path);
  }
}

// Check server-side Cloudflare route guard independently of the React bundle.
const { onRequest: guardTestDetail } = await import('../functions/test/[[path]].js');
const runGuard = async (pathname) => guardTestDetail({
  request: new Request('https://kyotsu.org' + pathname),
  next: () => new Response(null, { status: 204 }),
});
const blocked = await runGuard('/test/does-not-exist.pdf/');
if (blocked.status !== 404 || !blocked.headers.get('X-Robots-Tag')?.includes('noindex')) {
  errors.push('Cloudflare guard did not 404 an unknown detail page');
}
for (const pdf of registeredPdfs) {
  const allowed = await runGuard('/test/' + encodeURIComponent(pdf) + '/');
  if (allowed.status !== 204) errors.push('Cloudflare guard rejected a registered exam detail: ' + pdf);
}

// Prep-school labels must be bound to the correct year, question count and source.
const prepSource = readFileSync(join(root, 'src/app/data/prepSchoolEvaluations.ts'), 'utf8');
const prepMarker = 'PREP_SCHOOL_EVALUATIONS: Record<string, Record<string, PrepSchoolReview>> = ';
const prep = JSON.parse(prepSource.split(prepMarker)[1].trim().replace(/;$/, ''));
const researchSource = readFileSync(join(root, 'src/app/data/commonTest2026Research.ts'), 'utf8');
const researchMarker = 'COMMON_TEST_2026_RESEARCH: Record<string, MainExamResearch> = ';
const research = JSON.parse(researchSource.split(researchMarker)[1].trim().replace(/;$/, ''));
const oldSource = readFileSync(join(root, 'src/app/data/commonTest2025GroupComparison.ts'), 'utf8');
const oldMarker = 'COMMON_TEST_GROUP_COMPARISONS: Record<string, GroupComparison> = ';
const old = JSON.parse(oldSource.split(oldMarker)[1].trim().replace(/;$/, ''));
for(const [year, subjects] of Object.entries(prep)) {
  for(const [subject, rating] of Object.entries(subjects)) {
    if(rating.zkai) {
      const groups = year === '2026' ? research[subject]?.parts : old[subject]?.groups;
      if(!groups || groups.length!==rating.zkai.length)
        errors.push('Prep-school question count mismatch: '+year+' '+subject);
      if(!rating.zkaiUrl?.startsWith('https://www.zkai.co.jp/kyotsu-test/'))
        errors.push('Unverified prep-school source format: '+year+' '+subject);
    }
  }
}
if(Object.values(prep['2026']).filter(x=>x.zkai).length!==14 ||
   Object.values(prep['2025']).filter(x=>x.zkai).length!==14 ||
   Object.values(prep['2026']).filter(x=>x.toshin).length!==23)
  errors.push('Unexpected prep-school coverage.');

const zkai24Source = readFileSync(join(root,'src/app/data/zkai2024QuestionRatings.ts'),'utf8');
const zkai24Marker = 'ZKAI_2024_QUESTION_RATINGS: Record<string,HistoricRatingSubject> = ';
const zkai24 = JSON.parse(zkai24Source.split(zkai24Marker)[1].trim().replace(/;$/, ''));
if (Object.keys(zkai24).length !== 14 ||
    Object.values(zkai24).reduce((n,entry)=>n+entry.parts.length,0) !== 76) {
  errors.push('Z-kai 2024 difficulty data count mismatch');
}
for(const [subject,entry] of Object.entries(zkai24)) {
  if (!entry.sourceUrl.startsWith('https://www.zkai.co.jp/kyotsu-test/bunseki-2024/') ||
      !entry.parts.every(p=>p.label && p.topic && p.difficulty)) {
    errors.push('Invalid 2024 source or part: '+subject);
  }
}
const zkai23Source = readFileSync(join(root,'src/app/data/zkai2023QuestionRatings.ts'),'utf8');
const zkai23Marker = 'ZKAI_2023_QUESTION_RATINGS: Record<string,HistoricRatingSubject> = ';
const zkai23 = JSON.parse(zkai23Source.split(zkai23Marker)[1].trim().replace(/;$/, ''));
if (Object.keys(zkai23).length !== 18 ||
    Object.values(zkai23).reduce((n,entry)=>n+entry.parts.length,0) !== 98) {
  errors.push('Z-kai 2023 difficulty data count mismatch');
}
for(const [subject,entry] of Object.entries(zkai23)) {
  if (!entry.sourceUrl.startsWith('https://www.zkai.co.jp/kyotsu-test/bunseki-2023/') ||
      !entry.parts.every(p=>p.label && p.topic && p.difficulty)) {
    errors.push('Invalid 2023 source or part: '+subject);
  }
}
const zkai22Source = readFileSync(join(root,'src/app/data/zkai2022QuestionRatings.ts'),'utf8');
const zkai22Marker = 'ZKAI_2022_QUESTION_RATINGS: Record<string,HistoricRatingSubject> = ';
const zkai22 = JSON.parse(zkai22Source.split(zkai22Marker)[1].trim().replace(/;$/, ''));
if (Object.keys(zkai22).length !== 18 ||
    Object.values(zkai22).reduce((n,entry)=>n+entry.parts.length,0) !== 99) {
  errors.push('Z-kai 2022 difficulty data count mismatch');
}
for(const [subject,entry] of Object.entries(zkai22)) {
  if (!entry.sourceUrl.startsWith('https://www.zkai.co.jp/kyotsu-test/bunseki-2022/') ||
      !entry.parts.every(p=>p.label && p.topic && p.difficulty)) {
    errors.push('Invalid 2022 source or part: '+subject);
  }
}
const zkai21Source = readFileSync(join(root,'src/app/data/zkai2021QuestionRatings.ts'),'utf8');
const zkai21Marker = 'ZKAI_2021_QUESTION_RATINGS: Record<string,HistoricRatingSubject> = ';
const zkai21 = JSON.parse(zkai21Source.split(zkai21Marker)[1].trim().replace(/;$/, ''));
if (Object.keys(zkai21).length !== 18 ||
    Object.values(zkai21).reduce((n,entry)=>n+entry.parts.length,0) !== 99) {
  errors.push('Z-kai 2021 difficulty data count mismatch');
}
for(const [subject,entry] of Object.entries(zkai21)) {
  if (!entry.sourceUrl.startsWith('https://www.zkai.co.jp/kyotsu-test/bunseki-2021/') ||
      !entry.parts.every(p=>p.label && p.topic && p.difficulty)) {
    errors.push('Invalid 2021 source or part: '+subject);
  }
}

// Confirm new 2021 sections remain in the HTML served to search and ad crawlers.
for(const [pdf, topic] of [
  ['2021_日本史B_本試験問題.pdf', '貨幣の歴史'],
  ['2021_世界史B_本試験問題.pdf', '資料と世界史上の出来事'],
  ['2021_地理B_本試験問題.pdf', '京都府宮津市周辺'],
  ['2021_化学基礎_本試験問題.pdf', '陽イオン交換樹脂'],
  ['2021_生物基礎_本試験問題.pdf', '水分調節'],
  ['2021_地学基礎_本試験問題.pdf', '地球の活動'],
  ['2021_現代社会_本試験問題.pdf', '買い物弱者'],
  ['2021_倫理_本試験問題.pdf', '日本思想'],
  ['2021_政治経済_本試験問題.pdf', '日本の開発協力'],
  ['2021_倫理政治経済_本試験問題.pdf', '民主主義'],
]) {
  const name = join(dist, 'test', pdf, 'index.html');
  if (!existsSync(name)) {
    errors.push('2021 detail article missing: ' + pdf);
    continue;
  }
  const html = readFileSync(name, 'utf8');
  if (!html.includes(topic) || !html.includes('Ｚ会難度')) {
    errors.push('2021 source-based question analysis missing: ' + pdf);
  }
}

// Confirm 2022/2023 civics source-based analysis is included in crawlable HTML.
for (const [pdf, topic] of [
  ['2022_現代社会_本試験問題.pdf','持続可能な社会の形成'],
  ['2022_倫理_本試験問題.pdf','未来世代に対する責任'],
  ['2022_政治経済_本試験問題.pdf','経済主体の関係'],
  ['2022_倫理政治経済_本試験問題.pdf','経済主体の関係'],
  ['2023_現代社会_本試験問題.pdf','子どもの貧困'],
  ['2023_倫理_本試験問題.pdf','不平等・格差'],
  ['2023_政治経済_本試験問題.pdf','SDGs'],
  ['2023_倫理政治経済_本試験問題.pdf','戦争と平和'],
]) {
 const target=join(dist,'test',pdf,'index.html');
 if(!existsSync(target)) {
   errors.push('Civics detail not generated: '+pdf);
   continue;
 }
 const html=readFileSync(target,'utf8');
 if(!html.includes(topic)||!html.includes('Ｚ会難度'))
   errors.push('Missing sourced civics data on '+pdf);
}

// Download regression: the /dl Cloudflare Pages Function must be routed.
// A hidden iframe targets /dl (not /test/), so omitting this breaks all DL buttons.
const pagesRoutes = JSON.parse(readFileSync(join(dist, '_routes.json'), 'utf8'));
if (!pagesRoutes.include.includes('/dl')) errors.push('Download endpoint /dl excluded by _routes.json');
if (!pagesRoutes.include.includes('/test/*')) errors.push('Existing /test/* guard unexpectedly disabled');
const dlFunction = readFileSync(join(root, 'functions/dl.ts'), 'utf8');
const dlHelper = readFileSync(join(root, 'src/app/utils/downloadFile.ts'), 'utf8');
if (!dlFunction.includes('export async function onRequestGet') ||
    !dlFunction.includes('Content-Disposition') ||
    !dlFunction.includes('R2_HOST')) {
  errors.push('Download function missing, unguarded, or lacks attachment response');
}
if (!dlHelper.includes('/dl?') || !dlHelper.includes('frame.src = endpoint')) {
  errors.push('Download button helper no longer calls /dl');
}

// AdSense readiness: ownership code, ads.txt and sitemap directives must agree.
const publicAds = readFileSync(join(root, 'public/ads.txt'), 'utf8');
const siteIndex = readFileSync(join(root, 'index.html'), 'utf8');
const robots = readFileSync(join(root, 'public/robots.txt'), 'utf8');
if (!publicAds.includes('google.com, pub-6347877335585085, DIRECT')) errors.push('AdSense ads.txt publisher mismatch');
if (!siteIndex.includes('ca-pub-6347877335585085')) errors.push('AdSense head verification script absent');
if (!robots.includes('Sitemap: https://kyotsu.org/sitemap.xml')) errors.push('robots.txt sitemap address mismatch');

console.log(JSON.stringify({ pagesChecked: checked, tests: cases.length, footerLinks: footerRoutes.length, errors }, null, 2));
if (errors.length) process.exitCode = 1;
