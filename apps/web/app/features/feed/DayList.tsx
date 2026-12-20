// A page of reports grouped by Beijing day with the same rail and rows as the home timeline
// (全部动态, topics, search results).
import { IntentLink } from "../../components/ui/IntentLink";
import { ToggleChip } from "../../components/ui/Controls";
import { useMemo } from "react";
import type { FeedItemSummary, TopicPageRow } from "@aihot/contracts/site";
import { IconChevronRight } from "../../components/icons";
import { beijingDate } from "@aihot/contracts/time";
import { byBeijingDay } from "../../lib/format";
import { markRead, setSortByScore, useReadSet, useSortByScore } from "../../lib/local-state";
import { DayHeader, TimelineSlot } from "./Timeline";
import { FeedItem } from "./FeedItem";
import { useT } from "../../lib/i18n";

export function DayList({ items, rows, todayCount = null, headerAside, tagTopics, currentTopicSlug, allowScoreSort = false }: {
  items: FeedItemSummary[];
  /** Each item's row, as home folds it (topic pages): placed by the row's time, with its counts and developments. */
  rows?: TopicPageRow[];
  todayCount?: number | null;
  headerAside?: React.ReactNode;
  tagTopics?: Record<string, string>;
  currentTopicSlug?: string;
  allowScoreSort?: boolean;
}) {
  const t = useT();
  const readSet = useReadSet();
  const sortByScore = useSortByScore();
  const useScoreOrder = allowScoreSort && sortByScore;
  const today = beijingDate(Date.now());
  const days = useMemo(() => {
    const grouped = byBeijingDay(items.map((it, i) => ({ it, row: rows?.[i], at: rows?.[i]?.anchorAt ?? it.timelineAt })), (e) => e.at);
    if (!useScoreOrder) return grouped;
    return grouped.map((g) => ({
      ...g,
      entries: [...g.entries].sort((a, b) => (b.it.score ?? -1) - (a.it.score ?? -1)),
    }));
  }, [items, rows, useScoreOrder]);
  const scoreToggle = allowScoreSort ? (
    <ToggleChip on={sortByScore} onToggle={() => setSortByScore(!sortByScore)}>
      {t("按评分", "Top scored")}
    </ToggleChip>
  ) : null;
  const firstAside = headerAside || scoreToggle ? (
    <span className="inline-flex items-center gap-2">
      {headerAside}
      {scoreToggle}
    </span>
  ) : undefined;
  return (
    <div>
      {scoreToggle && days.length > 0 && <div className="mb-2 flex justify-end lg:hidden">{scoreToggle}</div>}
      {days.map(({ day, entries: list }, i) => (
        // Relevance can split a day into several runs. Keep the key stable when a new report tops the day.
        <section key={`${day}:${i}`} aria-label={day}>
          <DayHeader day={day} today={today} count={day === today ? todayCount : null} aside={i === 0 ? firstAside : undefined} asideOnPhone={!scoreToggle} />
          <ol className="lg:pt-1">
            {list.map(({ it, row, at }) => (
              <TimelineSlot key={it.id} at={at}>
                <FeedItem item={it} group={row?.group} developments={row?.developments} read={readSet.has(it.id)} onOpen={markRead} showTags tagTopics={tagTopics} currentTopicSlug={currentTopicSlug} at={at} />
              </TimelineSlot>
            ))}
          </ol>
        </section>
      ))}
    </div>
  );
}

/**
 * Numbered pages (the list stays crawlable), with previous / next at the ends. Phones show previous,
 * "2 / 50" and next as large buttons; the numbers stay in the page for crawlers.
 */
export function Pagination({ page, pageCount, href }: { page: number; pageCount: number; href: (p: number) => string }) {
  const t = useT();
  if (pageCount <= 1) return null;
  const pages = [...new Set([1, pageCount, page - 2, page - 1, page, page + 1, page + 2].filter((p) => p >= 1 && p <= pageCount))].sort((a, b) => a - b);
  const btn = "inline-flex h-9 min-w-9 items-center justify-center rounded-full px-2.5 transition-colors touch:h-11 touch:min-w-11";
  return (
    <nav aria-label={t("分页", "Pages")} className="mt-6 flex flex-wrap items-center justify-center gap-3 lg:gap-1">
      {page > 1 && (
        <IntentLink to={href(page - 1)} className={`${btn} h-11 border border-line-strong bg-surface px-5 text-ui-body-sm text-ink-2 active:bg-bg-sunk lg:h-9 touch:h-11 lg:px-3 lg:text-ui-label lg:text-ink-3 lg:hover:border-ink-4 lg:hover:text-ink`}>
          {t("上一页", "Previous")}
        </IntentLink>
      )}
      <span className="num px-1 text-ui-label text-ink-4 lg:hidden">
        {page} / {pageCount}
      </span>
      {pages.map((p, i) => (
        <span key={p} className="hidden items-center gap-1 lg:flex">
          {i > 0 && p - pages[i - 1]! > 1 && <span className="px-0.5 text-ink-4">…</span>}
          <IntentLink
            to={href(p)}
            aria-current={p === page ? "page" : undefined}
            className={`num ${btn} text-ui-label ${p === page ? "bg-ink font-semibold text-bg" : "text-ink-3 hover:bg-bg-sunk hover:text-ink"}`}
          >
            {p}
          </IntentLink>
        </span>
      ))}
      {page < pageCount && (
        <IntentLink to={href(page + 1)} className={`${btn} h-11 gap-0.5 border border-line-strong bg-surface px-5 text-ui-body-sm text-ink-2 active:bg-bg-sunk lg:h-9 touch:h-11 lg:px-3 lg:text-ui-label lg:text-ink-3 lg:hover:border-ink-4 lg:hover:text-ink`}>
          {t("下一页", "Next")} <IconChevronRight size={14} />
        </IntentLink>
      )}
    </nav>
  );
}
