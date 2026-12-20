// Topic pages: which articles a topic takes, and their counts.
// Written before the code, from the ways it can go wrong:
// - a company topic takes an article about another company that only mentions it (several subjects,
//   its name nowhere in the title), or drops one about it whose title names it in English, in another
//   case, next to Chinese text, or only by a product (it is the article's only subject);
// - a Latin name matches inside another word ("Metadata" is not Meta); a headline naming a company
//   that is not a subject of the article gets in;
// - a technical-direction topic stops taking its tags;
// - withdrawn or not yet released articles appear in a list or a count;
// - an article or story page names a topic its reports do not belong to;
// - an article page cannot tell which of its tags are a topic's own, so they link to filtered lists;
// - a topic without content has no page, or an unknown slug or a page past the end has one.
import { fact, mediaSource as MEDIA, officialSource as OFFICIAL, report, story, topicTag as T } from "./topic-fixtures.ts";
import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { ENGLISH } from "@aihot/contracts/english";
import { beijingDate, beijingMidnight } from "@aihot/contracts/time";
import type { TopicPageRow } from "@aihot/contracts/site";
import { closeDb, sql } from "@aihot/backend/db";
import { stopBoss } from "@aihot/backend/jobs/queue";
import { installModules } from "@aihot/backend/modules";
import { leadRowOf } from "@aihot/backend/publication/timeline";
import { TOPICS, loadTopicPage, listTopicSummaries, topicsOfStory } from "@aihot/backend/publication/topics";
import { buildApp } from "../apps/api/src/app.ts";

const app = await buildApp();

before(async () => {
  await sql`INSERT INTO sources (id, name, kind, tier, participation_mode, next_fetch_at) VALUES
    (${OFFICIAL}, 'Official', 'rss', 'T1', 'editorial', '2100-01-01'),
    (${MEDIA}, 'Media', 'rss', 'T2', 'editorial', '2100-01-01')`;
});
after(async () => {
  await app.close();
  await stopBoss();
  await closeDb();
});

const hoursAgo = (h: number) => new Date(Date.now() - h * 3600_000);
const ids = (items: Array<{ id: string }>) => items.map((i) => i.id);
const page = async (slug: string, p = 1) => {
  const data = await loadTopicPage(slug, p, new Date());
  assert.ok(data, `${slug} page ${p}`);
  return data;
};
/** Every article of a topic, over all its pages. */
async function members(slug: string): Promise<string[]> {
  const first = await page(slug);
  const out = ids(first.items);
  for (let p = 2; p <= first.pageCount; p++) out.push(...ids((await page(slug, p)).items));
  return out;
}

test("a company topic takes the articles about it, not the ones that only mention it", async () => {
  const about = await report({ at: hoursAgo(30), title: `《历史教学》刊发大单元专题 ${T}`, subjects: ["lishijiaoxue"] });
  const product = await report({ at: hoursAgo(31), title: `历史教学社发布2026年征稿启事 ${T}`, subjects: ["lishijiaoxue"] });
  const english = await report({ at: hoursAgo(32), title: `核心期刊联合研讨会 ${T}`, originalTitle: `历史教学社与社科网联合举办研讨会 ${T}`, subjects: ["lishijiaoxue", "cssn"] });
  const subpoena = await report({ at: hoursAgo(33), title: `中国社会科学网发布高中历史教研综述 ${T}`, subjects: ["cssn", "lishijiaoxue", "zhonghua"] });
  const lowerCase = await report({ at: hoursAgo(34), title: `社科网公布史学前沿研讨安排 ${T}`, subjects: ["cssn", "lishijiaoxue"] });
  const pact = await report({ at: hoursAgo(35), title: `多家教研机构联合发布历史教研倡议 ${T}`, subjects: ["cssn", "lishijiaoxue", "gjrwls"] });
  const metadata = await report({ at: hoursAgo(36), title: `非私家历史报道，社科网参与 ${T}`, subjects: ["thepaper-history", "cssn"] });
  const adjacent = await report({ at: hoursAgo(37), title: `澎湃私家历史推出先秦史料特辑 ${T}`, subjects: ["thepaper-history", "cssn"] });
  const headline = await report({ at: hoursAgo(38), title: `《历史教学》被一篇盘点提到 ${T}`, subjects: ["gjrwls"] });
  const bigUnit = await report({ at: hoursAgo(39), title: `大单元教学实践框架发布 ${T}`, tags: ["大单元教学"] });

  const lishijiaoxue = await members("lishijiaoxue");
  for (const id of [about, product, english]) assert.ok(lishijiaoxue.includes(id), "about 历史教学");
  for (const id of [subpoena, lowerCase, pact, headline]) assert.ok(!lishijiaoxue.includes(id), "only mentions 历史教学");
  const cssn = await members("cssn");
  for (const id of [subpoena, lowerCase, metadata]) assert.ok(cssn.includes(id), "about 社科网");
  for (const id of [english, pact]) assert.ok(!cssn.includes(id), "only mentions 社科网");
  const thepaper = await members("thepaper-history");
  assert.ok(thepaper.includes(adjacent), "澎湃私家历史 named in title");
  assert.ok(!thepaper.includes(metadata), "not about 澎湃私家历史");
  assert.ok((await members("big-unit")).includes(bigUnit), "a field topic takes its tag");

  // The article page names the topics it belongs to.
  const topicsOf = async (id: string) => {
    const res = await app.inject({ method: "GET", url: `/api/site/items/${id}` });
    return (JSON.parse(res.body) as { topics: Array<{ slug: string }> }).topics.map((t) => t.slug);
  };
  assert.deepEqual(await topicsOf(about), ["lesson-designs", "lishijiaoxue"]);
  assert.deepEqual(await topicsOf(subpoena), ["lesson-designs", "cssn"]);
  assert.deepEqual(await topicsOf(pact), ["lesson-designs"]);
  assert.deepEqual(await topicsOf(bigUnit), ["lesson-designs", "big-unit"]);
});

test("an article page says which of its tags are a topic's own", async () => {
  const id = await report({ at: hoursAgo(3), title: `《历史教学》刊发大单元史料实证专题 ${T}`, subjects: ["lishijiaoxue", "cssn"], tags: ["大单元教学", "史料实证", "《历史教学》", "中国社会科学网", "自定义词"] });
  const res = await app.inject({ method: "GET", url: `/api/site/items/${id}` });
  const body = JSON.parse(res.body) as { tags: string[]; tagTopics: Record<string, string>; topics: Array<{ slug: string }> };
  assert.deepEqual(body.tags, ["教学设计", "大单元教学", "史料实证", "《历史教学》", "中国社会科学网", "自定义词"]);
  assert.deepEqual(body.tagTopics, { "教学设计": "lesson-designs", "大单元教学": "big-unit", "史料实证": "historical-evidence", "《历史教学》": "lishijiaoxue", "中国社会科学网": "cssn" });
  assert.deepEqual(body.topics.map((t) => t.slug), ["lesson-designs", "big-unit", "historical-evidence", "lishijiaoxue"]);
});

test("renaming a company topic keeps its old full name usable for search", async () => {
  const id = await report({at: hoursAgo(2), title: `《读书》杂志历史书评速递 ${T}`, subjects: ['dushu'], selected: false});
  for (const query of ['生活·读书·新知三联书店', '读书杂志']) {
    const res = await app.inject({method: 'GET', url: `/api/site/pool?q=${encodeURIComponent(query)}`});
    assert.equal(res.statusCode, 200);
    assert.ok(ids(JSON.parse(res.body).items).includes(id), 'full organization names must still find subject-tagged reports');
  }
});

test("a story page names the topics of its reports", async () => {
  const launch = await story(`大单元教学新方案发布 ${T}`);
  await report({ source: OFFICIAL, at: hoursAgo(26), title: `大单元教学新方案发布 ${T}`, tags: ["大单元教学"], fact: await fact(launch.id, "发布大单元方案") });
  assert.deepEqual(await topicsOfStory(launch.id), [{ slug: "lesson-designs", name: "教学设计" }, { slug: "big-unit", name: "大单元教学" }]);
});

test("withdrawn articles stay out of lists and counts", async () => {
  const kept = await report({ at: hoursAgo(5), title: `《读书》杂志发布历史新书评 ${T}`, subjects: ["dushu"] });
  const withdrawn = await report({ at: hoursAgo(4), title: `《读书》杂志撤回的消息 ${T}`, subjects: ["dushu"] });
  await sql`UPDATE publications SET visibility = 'withdrawn' WHERE article_id = ${withdrawn}`;

  const data = await page("dushu");
  assert.deepEqual(ids(data.items), [kept]);
  assert.equal(data.topic.total, 1);
  const summary = (await listTopicSummaries()).topics.find((t) => t.slug === "dushu")!;
  assert.equal(summary.latest?.title, `《读书》杂志发布历史新书评 ${T}`, "the index shows the newest public article");
});

// A page past the end once had content: as a topic's pages shrink, its address leads to the last page, for
// now only (307), since the page comes back as the topic grows; a permanent redirect would outlive it.
test("every topic has a page; unknown topics have none, and a page past the end leads to the last one", async () => {
  const empty = await page("bjnews-book");
  assert.equal(empty.topic.indexable, false, "a topic without content is not indexed");
  assert.deepEqual(empty.items, []);
  assert.equal(await loadTopicPage("not-a-topic", 1, new Date()), null);
  assert.equal(await loadTopicPage("bjnews-book", 2, new Date()), null);
  for (const base of ["/api/site", ...(ENGLISH ? ["/api/site/en"] : [])]) {
    const past = await app.inject({ method: "GET", url: `${base}/topics/bjnews-book?page=2` });
    assert.equal(past.statusCode, 307, "for now, not for good");
    assert.equal(past.headers.location, `${base}/topics/bjnews-book?page=1`);
    assert.deepEqual(JSON.parse(past.body), { mergedInto: "1" });
    assert.equal((await app.inject({ method: "GET", url: `${base}/topics/not-a-topic?page=2` })).statusCode, 404);
  }
  const index = await app.inject({ method: "GET", url: "/api/site/topics" });
  const body = JSON.parse(index.body) as { groups: Array<{ key: string }>; topics: Array<{ slug: string }> };
  assert.deepEqual(body.groups.map((g) => g.key), ["genre", "field", "company"]);
  assert.deepEqual(body.topics.map((t) => t.slug).sort(), TOPICS.map((t) => t.slug).sort(), "the index lists every topic");
});

// Failure cases: an event's facts of one day each taking a row on a topic page; its lead or counts other than
// home's when the topic keeps the whole row; a fact outside the topic listed under the topic's, or leading
// its row; the owner's own article folded away; totals and pages still counting reports rather than rows.
test("a topic page shows an event's day as one row, led and counted as home leads and counts it", async () => {
  const own = `${OFFICIAL}-own`;
  await sql`INSERT INTO sources (id, name, kind, tier, participation_mode, next_fetch_at) VALUES (${own}, 'Own', 'rss', 'T2', 'editorial', '2100-01-01')`;
  installModules([{ name: "test-presentation", independentSelectedSources: [own] }]);
  try {
    // 10:00 Beijing three days ago and the hours after it: one Beijing day.
    const base = beijingMidnight(beijingDate(new Date(Date.now() - 3 * 86_400_000))).getTime() + 10 * 3600_000;
    const at = (h: number) => new Date(base + h * 3600_000);
    const zhonghua = (title: string) => ({ title: `${title} ${T}`, subjects: ["zhonghua"] });
    // An event the topic keeps whole: the launch (two sources), its listing, and the owner's article on the launch.
    const whole = await story(`中华书局新书 ${T}`);
    const launch = await fact(whole.id, "launch"), listing = await fact(whole.id, "listing");
    const released = await report({ ...zhonghua("中华书局出版新点校本史记"), source: OFFICIAL, at: at(0), fact: launch });
    const covered = await report({ ...zhonghua("中华书局点校本史记上市"), at: at(1), fact: launch });
    const listed = await report({ ...zhonghua("中华书局新书入驻微信读书"), at: at(2), fact: listing });
    const reviewed = await report({ ...zhonghua("精读中华书局新版点校本"), source: own, at: at(3), fact: launch });
    // An event the topic keeps part of: home leads that day with a fact outside the topic.
    const partial = await story(`国历特稿 ${T}`);
    const big = await fact(partial.id, "gjrwls"), small = await fact(partial.id, "zhonghua");
    const gjrwls = await report({ title: `国家人文历史发布专题评析 ${T}`, subjects: ["gjrwls"], source: OFFICIAL, at: at(4), fact: big });
    await report({ title: `专题评析全文解读 ${T}`, subjects: ["gjrwls"], at: at(5), fact: big });
    const joined = await report({ ...zhonghua("中华书局配合专题评析推出延伸书单"), at: at(6), fact: small });
    // Reports of other days, one row each: 21 seats in 20 rows, one page as rows (two as seats were).
    for (let i = 1; i <= 17; i++) await report({ ...zhonghua(`中华书局书讯 ${i}`), at: at(-24 * i) });

    const first = await page("zhonghua");
    const rows = new Map<string, TopicPageRow>();
    for (let p = 1; p <= first.pageCount; p++) {
      const data = p === 1 ? first : await page("zhonghua", p);
      data.items.forEach((it, i) => rows.set(it.id, data.rows![i]!));
    }
    const now = new Date();
    const home = (await leadRowOf(released, launch, now))!;
    assert.deepEqual(rows.get(released)?.developments?.map((d) => d.id), [listed], "the listing under the launch");
    assert.deepEqual(rows.get(released)?.group, home.group, "home's counts and members");
    assert.deepEqual(rows.get(released)?.developments, home.developments);
    assert.ok(!rows.has(listed) && !rows.has(covered), "neither a development nor a report its fact's seat does not hold takes a row");
    assert.ok(rows.has(reviewed) && !rows.get(reviewed)?.developments, "the owner's own article keeps a row of its own");
    assert.ok(!rows.has(gjrwls), "a fact outside the topic takes no row");
    assert.equal(rows.get(joined)?.developments, undefined, "nor sits under the topic's fact");
    assert.ok(Date.parse(rows.get(joined)!.anchorAt) >= at(6).getTime(), "placed by the topic's fact, not the earlier one outside it");
    assert.deepEqual((await leadRowOf(gjrwls, big, now))?.developments?.map((d) => d.id), [joined], "home leads that day with the other fact");
    assert.equal(rows.size, 20);
    assert.equal(first.topic.total, 20, "the total counts rows");
    assert.equal(first.pageCount, 1, "pages count rows");
    assert.equal(await loadTopicPage("zhonghua", 2, new Date()), null);
  } finally { installModules([]); }
});
