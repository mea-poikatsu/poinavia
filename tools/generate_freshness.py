#!/usr/bin/env python3
"""
tools/generate_freshness.py — 「最近の更新」レール（freshness-rail）の生成器。

経緯：元の生成ツールはワークスペース内・poinavia リポジトリ内・コード検索の
いずれにも残っていなかったため、ライブ実物の欄の形式（HTML構造・並び・
日付の付け方）を読み取り、同等の生成手段として再構築した
（2026-12-03 SITE-S01FRESH-20261203）。手編集ではなく本ツールで生成する。

正本：services-data.json（--data で指定。既定はワークスペースの SSOT）。
対象：index.html 内の freshness-rail:start 〜 freshness-rail:end の間だけを
付け替える。他の部分には触らない。冪等（同じ正本＋同じ日付なら同じ出力、
変化が無ければ書き込まない）。

生成ルール（実物の欄から復元）：
1. 期限項目：deadline に ISO 日付（YYYY-MM-DD）を含み、その日付が生成日から
   45 日以内に到来するサービスを、正本の並び順で出す。
   文面は「{name}のキャンペーンは{M月D日（曜）}まで」、日付ラベルは
   確認日（verified）の M/D 表記。残り 1〜31 日なら「あとN日」バッジを付ける。
2. 確認項目：確認日（verified）の新しい順にグループ化する。最新グループが
   4 件以上なら「全{N}サービスの紹介コード・特典を確認しました」
   （リンク先 #services・「確認済み」バッジ）に集約し、4 件未満なら個別に出す。
   次のグループは個別に「{name}の特典・条件を確認しました」。
3. 欄全体は最大 6 件（期限項目→確認項目の順）。

使い方：
  python3 tools/generate_freshness.py [--data PATH] [--page PATH]
                                      [--today YYYY-MM-DD] [--check]
  --check は書き込まず、差分の有無だけを終了コード（0=差分なし / 2=差分あり）
  と標準出力で知らせる。
"""

import argparse
import datetime
import html
import json
import re
import sys
from pathlib import Path

WEEKDAYS = "月火水木金土日"
DEADLINE_WINDOW_DAYS = 45
BADGE_MIN_DAYS = 1
BADGE_MAX_DAYS = 31
AGGREGATE_MIN = 4
MAX_ITEMS = 6

START_MARKER = "<!-- freshness-rail:start"
END_MARKER = "<!-- freshness-rail:end -->"


def md(d: datetime.date) -> str:
    return f"{d.month}/{d.day}"


def parse_deadline(text):
    if not text:
        return None
    m = re.search(r"(20\d{2})-(\d{2})-(\d{2})", text)
    if not m:
        return None
    return datetime.date(int(m.group(1)), int(m.group(2)), int(m.group(3)))


def build_items(services, today):
    # 掲載対象（surfaces.site=true）のサービスだけを欄に出す。
    # 対象外化したサービス（例：ポイントインカム 2026-12-05、げっとま）を
    # 再生成で復活させないための絞り込み。
    services = [s for s in services
                if (s.get("surfaces") or {}).get("site") is True]
    items = []

    # 1. 期限項目（正本の並び順）
    for s in services:
        dl = parse_deadline(s.get("deadline"))
        if dl is None:
            continue
        remain = (dl - today).days
        if remain < 0 or remain > DEADLINE_WINDOW_DAYS:
            continue
        verified = datetime.date.fromisoformat(s["verified"])
        badge = ""
        if BADGE_MIN_DAYS <= remain <= BADGE_MAX_DAYS:
            badge = f'<span class="rail-badge limit">あと{remain}日</span>'
        items.append(
            f'<li><span class="dt">{md(verified)}</span>'
            f'<a href="#svc-{s["slug"]}">{html.escape(s["name"])}のキャンペーンは'
            f"{dl.month}月{dl.day}日（{WEEKDAYS[dl.weekday()]}）まで</a>{badge}</li>"
        )

    # 2. 確認項目（確認日の新しい順にグループ化）
    groups = {}
    for s in services:
        groups.setdefault(s["verified"], []).append(s)
    dates = sorted(groups.keys(), reverse=True)
    for gi, vdate in enumerate(dates[:2]):
        members = groups[vdate]
        d = datetime.date.fromisoformat(vdate)
        if gi == 0 and len(members) >= AGGREGATE_MIN:
            items.append(
                f'<li><span class="dt">{md(d)}</span>'
                f'<a href="#services">全{len(members)}サービスの紹介コード・特典を確認しました</a>'
                f'<span class="rail-badge check">確認済み</span></li>'
            )
        else:
            for s in members:
                items.append(
                    f'<li><span class="dt">{md(d)}</span>'
                    f'<a href="#svc-{s["slug"]}">{html.escape(s["name"])}の特典・条件を確認しました</a>'
                    f'<span class="rail-badge check">確認済み</span></li>'
                )

    return items[:MAX_ITEMS]


def render_block(items):
    lines = [
        '    <h2 class="band" id="freshness">最近の更新'
        '<span class="sub">掲載内容を確認・更新した記録です（自動生成）</span></h2>',
        '    <ul class="rail-list">',
    ]
    lines += ["      " + it for it in items]
    lines.append("    </ul>")
    return lines


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--data", default=str(
        Path.home() / "workspace/site-migration/work/services-data.json"))
    ap.add_argument("--page", default=str(
        Path(__file__).resolve().parent.parent / "src/pages/index.html"))
    ap.add_argument("--today", default=None)
    ap.add_argument("--check", action="store_true")
    args = ap.parse_args()

    today = (datetime.date.fromisoformat(args.today)
             if args.today else datetime.date.today())
    data = json.loads(Path(args.data).read_text(encoding="utf-8"))
    items = build_items(data["services"], today)
    block = render_block(items)

    page_path = Path(args.page)
    lines = page_path.read_text(encoding="utf-8").splitlines()
    start = next(i for i, ln in enumerate(lines) if START_MARKER in ln)
    end = next(i for i, ln in enumerate(lines) if END_MARKER in ln)
    new_lines = lines[:start + 1] + block + lines[end:]
    changed = new_lines != lines

    if args.check:
        print("差分あり" if changed else "差分なし")
        for ln in block:
            print(ln)
        return 2 if changed else 0
    if changed:
        page_path.write_text("\n".join(new_lines) + "\n", encoding="utf-8")
        print(f"更新しました: {page_path}（{len(items)}件）")
    else:
        print("変化なし（書き込みません）")
    return 0


if __name__ == "__main__":
    sys.exit(main())
