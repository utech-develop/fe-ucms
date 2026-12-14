"use client";
import { useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { Link } from "@/shared/i18n/navigation";
import { localizePath } from "@/shared/i18n/routing";
import { todayIso, formatDate } from "@/shared/utils/format";
import { Chip } from "@/shared/ui/chip";
import { PageHeader } from "@/shared/ui/page-header";
import { Panel, PanelBody } from "@/shared/ui/panel";
import type { ExploreCatalog } from "../api/explore.server";
import { useProgress } from "../components/use-progress";
import type { Avatar } from "../types/explorer";
import { Portrait } from "../components/avatar";

export function RankingPage({
  players,
  places,
}: {
  players: ExploreCatalog["players"];
  places: ExploreCatalog["places"];
}) {
  const t = useTranslations("exploration"),
    locale = useLocale(),
    { current, user } = useProgress();
  const [period, setPeriod] = useState<"all" | "month" | "week">("all");
  const dates = Object.values(current.visits).sort(),
    today = todayIso();
  const recent = dates.filter(
    (d) =>
      period === "all" ||
      (period === "month"
        ? formatDate(d).slice(3) === formatDate(today).slice(3)
        : new Date(d).getTime() >= new Date(todayIso(-6) + "T00:00:00+07:00").getTime()),
  );
  const badges = (["bac", "trung", "nam"] as const).filter((region) =>
    places.filter((p) => p.region === region).every((p) => current.visits[p.id]),
  );
  type Region = "bac" | "trung" | "nam";
  const entries: {
    name: string;
    score: number;
    last: string;
    mine: boolean;
    avatar: Avatar;
    regions: readonly Region[];
  }[] = players.map((p) => ({
    name: p.name,
    score: p[period],
    last: p.last,
    mine: false,
    avatar: p.avatar,
    regions: p.regions,
  }));
  if (user && recent.length)
    entries.push({
      name: current.avatar.name || user.name,
      score: recent.length,
      last: recent.at(-1)!,
      mine: true,
      avatar: current.avatar,
      regions: badges,
    });
  const rows = entries
    .filter((p) => p.score > 0)
    .sort((a, b) => b.score - a.score || a.last.localeCompare(b.last))
    .map((p, i) => ({ ...p, rank: i + 1 }));
  const me = rows.find((p) => p.mine);
  const visible = rows.filter((p) => p.rank <= 10 || p.mine);
  return (
    <>
      <Link className="text-primary underline" href="/explore">
        {t("map")}
      </Link>
      <PageHeader title={t("ranking")} description={t("rankHint")} />
      <div className="flex flex-wrap gap-2">
        {(["all", "month", "week"] as const).map((k) => (
          <Chip key={k} selected={period === k} onClick={() => setPeriod(k)}>
            {t(k)}
          </Chip>
        ))}
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        {rows.slice(0, 3).map((p) => (
          <Panel key={p.rank} className={p.rank === 1 ? "bg-accent" : ""}>
            <PanelBody>
              <b className="text-primary">#{p.rank}</b>
              <Portrait avatar={p.avatar} size={54} />
              <h2 className="text-xl font-bold">{p.name}</h2>
              <p>
                {t("score")} · {p.score}
              </p>
            </PanelBody>
          </Panel>
        ))}
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr>
              {(["rank", "player", "last", "score"] as const).map((k) => (
                <th className="p-2" scope="col" key={k}>
                  {t(k)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visible.map((p) => (
              <tr className="border-t" key={p.rank}>
                <td className="p-2">{p.rank}</td>
                <th scope="row" className="p-2">
                  {p.name}
                  {p.regions.map((r) => (
                    <span className="block text-xs font-normal text-primary" key={r}>
                      {t("badge", { region: t(r) })}
                    </span>
                  ))}
                </th>
                <td>{formatDate(p.last)}</td>
                <td>{p.score}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {me ? (
        <p className="font-bold">
          {t("yourRank", { rank: me.rank })} {badges.map((r) => t("badge", { region: t(r) })).join(" · ")}
        </p>
      ) : (
        <Link
          className="text-primary underline"
          href={
            user ? "/explore" : { pathname: "/login", query: { callbackUrl: localizePath("/explore/ranking", locale) } }
          }
        >
          {t(user ? "first" : "guest")}
        </Link>
      )}
      <p className="text-sm text-muted-foreground">{t("sample")}</p>
    </>
  );
}
