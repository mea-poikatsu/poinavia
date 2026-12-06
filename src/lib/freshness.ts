// 「更新されていることが分かる仕組み」試作（2026-11-28、仕様: update-visibility-spec.md）
// 日付部品の単一の置き場。判定はすべてビルド時点・JST基準・ISO日付は UTC 0時として扱う（既存 index.astro の慣習を踏襲）。
//
// データ前提（実物確認済み）:
// - verified（確認日）は正本 services-data.json → src/data/services.ts の全18件に存在する → 表示・レールの確認イベントに使う。
// - updated（ページ更新日）は正本にも生成データにも存在しない → NEW／更新バッジとレールの更新イベントは
//   「データ前提が不足」として実装しない。verified で代用しない（一括確認で同日に集中し目印にならないため）。
//   正本に updated が追加され、services.ts に伝播した時点で、下の isNew/isUpdated と buildRailEvents の
//   updated 分岐がそのまま有効になる（ページ側に日付リテラルは持たない）。

import type { HubService } from '../data/services';

export const NEW_DAYS = 7;
export const UPDATED_DAYS = 14;
export const RAIL_WINDOW_DAYS = 30;
export const RAIL_LIMIT = 5;
export const COLLAPSE_THRESHOLD = 5;
export const DEADLINE_EVENT_LIMIT = 2;

export type ServiceWithUpdated = HubService & { updated?: string };

const DAY = 86400000;

const jstParts = new Intl.DateTimeFormat('ja-JP', {
  timeZone: 'Asia/Tokyo', year: 'numeric', month: 'numeric', day: 'numeric',
}).formatToParts(new Date());
const jget = (t: string) => Number(jstParts.find((p) => p.type === t)!.value);
export const todayUtc = Date.UTC(jget('year'), jget('month') - 1, jget('day'));

export const parseIso = (iso: string) => Date.parse(iso + 'T00:00:00Z');
/** ビルド日（JST）から iso までの経過日数。正=過去。 */
export const ageDays = (iso: string) => Math.round((todayUtc - parseIso(iso)) / DAY);
export const daysLeft = (iso: string) => Math.round((parseIso(iso) - todayUtc) / DAY);

export const md = (iso: string) => { const d = new Date(parseIso(iso)); return `${d.getUTCMonth() + 1}/${d.getUTCDate()}`; };
export const mdJp = (iso: string) => { const d = new Date(parseIso(iso)); return `${d.getUTCMonth() + 1}月${d.getUTCDate()}日`; };
export const fullJp = (iso: string) => { const d = new Date(parseIso(iso)); return `${d.getUTCFullYear()}年${d.getUTCMonth() + 1}月${d.getUTCDate()}日`; };
export const fullSlash = (iso: string) => { const d = new Date(parseIso(iso)); return `${d.getUTCFullYear()}/${d.getUTCMonth() + 1}/${d.getUTCDate()}`; };
export const wd = (iso: string) => new Intl.DateTimeFormat('ja-JP', { weekday: 'short', timeZone: 'UTC' }).format(new Date(parseIso(iso)));
export const verifiedFullLabel = (iso: string) => `確認 ${fullSlash(iso)}`;
export const updatedFullLabel = (iso: string) => `更新 ${fullSlash(iso)}`;

export const maxDate = (dates: string[]) => dates.reduce((a, b) => (parseIso(b) > parseIso(a) ? b : a));

/** サイト全体の最終更新日 = max(updated の最大値, verified の最大値)。updated が無い現状では verified の最大値になる。 */
export const siteLastModified = (services: HubService[]) => {
  const all = services.flatMap((s) => {
    const u = (s as ServiceWithUpdated).updated;
    return u ? [s.verified, u] : [s.verified];
  });
  return maxDate(all);
};

/** NEW／更新バッジ判定。使う日付は updated のみ（フォールバックなし）。現状 updated が無いため常に null を返すのが正しい状態。 */
export const freshnessBadge = (s: HubService): { label: string; cls: string } | null => {
  const u = (s as ServiceWithUpdated).updated;
  if (!u) return null;
  const age = ageDays(u);
  if (age >= 0 && age <= NEW_DAYS) return { label: 'NEW', cls: 'b-new' };
  if (age > NEW_DAYS && age <= UPDATED_DAYS) return { label: '更新', cls: 'b-upd' };
  return null;
};

export const deadlineDateOf = (s: HubService): string | null => {
  if (!s.deadline) return null;
  const m = s.deadline.match(/(\d{4})-(\d{2})-(\d{2})/);
  return m ? `${m[1]}-${m[2]}-${m[3]}` : null;
};

export interface RailEvent {
  date: string; // 表示日付（ISO）
  dateLabel: string; // M/D
  href: string;
  text: string;
  badge: string | null;
  badgeClass: string | null;
  kind: 'updated' | 'verified' | 'deadline' | 'bulk-verified';
}

/**
 * 「最近の更新」レールの自動生成（手書き配列を持たない）。
 * - 更新イベント: updated があるサービスのみ（現状0件＝データ前提不足のため発生しない）
 * - 確認イベント: verified。同日5件以上は1件に畳み込む。
 * - 期限イベント: deadline から日付抽出でき、期限まで30日以内・未経過のもの。別枠で最大2件。
 * - 並び: 日付降順、同日は updated > verified。直近30日以内から最大5件。0件なら最新3件を窓なしで出す。
 */
export const buildRailEvents = (services: HubService[]): RailEvent[] => {
  const events: RailEvent[] = [];

  // 更新イベント（updated 前提）
  for (const s of services) {
    const u = (s as ServiceWithUpdated).updated;
    if (!u) continue;
    const b = freshnessBadge(s);
    events.push({
      date: u, dateLabel: md(u), href: `#svc-${s.slug}`,
      text: `${s.name}の内容を更新しました（${s.benefit}）`,
      badge: b?.label ?? '更新', badgeClass: b?.cls ?? 'b-upd', kind: 'updated',
    });
  }

  // 確認イベント（一括確認の畳み込み）
  const byVerified = new Map<string, HubService[]>();
  for (const s of services) {
    const arr = byVerified.get(s.verified) ?? [];
    arr.push(s); byVerified.set(s.verified, arr);
  }
  for (const [date, group] of byVerified) {
    if (group.length >= COLLAPSE_THRESHOLD) {
      events.push({
        date, dateLabel: md(date), href: '#services',
        text: `全${group.length}サービスの紹介コード・特典を確認しました`,
        badge: '確認済み', badgeClass: 'b-check', kind: 'bulk-verified',
      });
    } else {
      for (const s of group) {
        events.push({
          date, dateLabel: md(date), href: `#svc-${s.slug}`,
          text: `${s.name}の特典・条件を確認しました`,
          badge: '確認済み', badgeClass: 'b-check', kind: 'verified',
        });
      }
    }
  }

  const kindRank = { updated: 0, verified: 1, 'bulk-verified': 1, deadline: 2 } as const;
  events.sort((a, b) => parseIso(b.date) - parseIso(a.date) || kindRank[a.kind] - kindRank[b.kind]);
  const inWindow = events.filter((e) => ageDays(e.date) <= RAIL_WINDOW_DAYS && ageDays(e.date) >= 0);
  const main = (inWindow.length ? inWindow : events).slice(0, RAIL_LIMIT);

  // 期限イベント（別枠・最大2件）
  const deadlineEvents: RailEvent[] = services
    .map((s) => ({ s, d: deadlineDateOf(s) }))
    .filter((x): x is { s: HubService; d: string } => !!x.d && daysLeft(x.d) >= 0 && daysLeft(x.d) <= 30)
    .sort((a, b) => daysLeft(a.d) - daysLeft(b.d))
    .slice(0, DEADLINE_EVENT_LIMIT)
    .map(({ s, d }) => ({
      date: s.verified, dateLabel: md(s.verified), href: `#svc-${s.slug}`,
      text: `${s.name}のキャンペーンは${mdJp(d)}（${wd(d)}）まで`,
      badge: `あと${daysLeft(d)}日`, badgeClass: 'b-limit', kind: 'deadline' as const,
    }));

  return [...deadlineEvents, ...main].slice(0, RAIL_LIMIT + DEADLINE_EVENT_LIMIT);
};

/** 期限カレンダー用: deadline を持つ全サービスを自動抽出（手書き配列の置換）。 */
export const buildDeadlines = (services: HubService[]) =>
  services
    .map((s) => ({ service: s, date: deadlineDateOf(s) }))
    .filter((x): x is { service: HubService; date: string } => !!x.date)
    .map((x) => ({ ...x, slug: x.service.slug, label: 'キャンペーン期限', left: daysLeft(x.date) }))
    .sort((a, b) => parseIso(a.date) - parseIso(b.date));
