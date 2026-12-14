"use client";
import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/shared/i18n/navigation";
import { localizePath } from "@/shared/i18n/routing";
import { Button } from "@/shared/ui/button";
import { PageHeader } from "@/shared/ui/page-header";
import { Panel, PanelBody } from "@/shared/ui/panel";
import { Chip } from "@/shared/ui/chip";
import { formatDate } from "@/shared/utils/format";
import type { ExploreCatalog } from "../api/explore.server";
import { distanceKm, empty, rankTravellers } from "../types/explorer";
import { useProgress } from "../components/use-progress";
import { Portrait } from "../components/avatar";

export function MapPage({
  places,
  scores,
  outline,
  demo,
}: {
  places: ExploreCatalog["places"];
  scores: { score: number; last: string }[];
  outline: string;
  demo: boolean;
}) {
  const findTour = useTranslations("reservation");
  const t = useTranslations("exploration"),
    locale = useLocale();
  const { current, update, user } = useProgress();
  const [chosen, setChosen] = useState("ho-guom"),
    [busy, setBusy] = useState(false),
    [message, setMessage] = useState("");
  const selected = places.find((p) => p.id === chosen) ?? places[0];
  const total = Object.keys(current.visits).length;
  const last = Object.values(current.visits).sort().at(-1);
  const ownRank =
    user && last
      ? rankTravellers([...scores.map((p) => ({ ...p, mine: false })), { score: total, last, mine: true }]).find(
          (p) => p.mine,
        )?.rank
      : undefined;
  function unlock(id: string) {
    const place = places.find((p) => p.id === id)!;
    setChosen(id);
    setMessage(t(current.visits[id] ? "repeat" : "opened", { name: place.name }));
    update((p) => ({ ...p, last: id, visits: { ...p.visits, [id]: p.visits[id] ?? new Date().toISOString() } }));
  }
  function locate() {
    if (!navigator.geolocation) {
      setMessage(t("failed"));
      return;
    }
    setBusy(true);
    setMessage("");
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        const [nearest] = places
          .map((p) => ({ p, km: distanceKm(coords.latitude, coords.longitude, p) }))
          .sort((a, b) => a.km - b.km);
        setBusy(false);
        setChosen(nearest.p.id);
        if (nearest.km <= 5) unlock(nearest.p.id);
        else setMessage(t("far", { name: nearest.p.name, km: Math.round(nearest.km) }));
      },
      (e) => {
        setBusy(false);
        setMessage(t(e.code === 1 ? "denied" : "failed"));
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 },
    );
  }
  return (
    <>
      <PageHeader title={t("map")} description={t("radius")} />
      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1.3fr)_minmax(280px,1fr)]">
        <div className="min-w-0 rounded-xl border bg-accent p-3">
          <svg viewBox="-10 -10 355 615" aria-label={t("map")} className="mx-auto h-[42vh] w-full md:h-[60vh]">
            <path d={outline} fill="var(--background)" stroke="var(--muted-foreground)" strokeWidth="2" />
            {places.map((p) => {
              const x = (p.lon - 102) * 38 * Math.cos((16 * Math.PI) / 180),
                y = (23.6 - p.lat) * 38;
              return (
                <g
                  key={p.id}
                  role="button"
                  tabIndex={0}
                  aria-label={p.name}
                  aria-pressed={chosen === p.id}
                  onClick={() => setChosen(p.id)}
                  onKeyDown={(e) => {
                    if (["Enter", " "].includes(e.key)) {
                      e.preventDefault();
                      setChosen(p.id);
                    }
                  }}
                  className="cursor-pointer"
                >
                  <title>{p.name}</title>
                  <circle cx={x} cy={y} r="12" fill="transparent" />
                  {chosen === p.id && (
                    <circle cx={x} cy={y} r="9" fill="none" stroke="var(--primary)" strokeWidth="2" />
                  )}
                  <circle
                    cx={x}
                    cy={y}
                    r="5"
                    fill={current.visits[p.id] ? "var(--primary)" : "var(--muted-foreground)"}
                  />
                  {current.last === p.id && (
                    <svg x={x - 10} y={y - 30} width="22" height="29" viewBox="0 0 120 150">
                      <Portrait avatar={current.avatar} />
                    </svg>
                  )}
                </g>
              );
            })}
          </svg>
        </div>
        <Panel id="selected-place" className="scroll-mt-28">
          <PanelBody>
            <p className="text-sm font-bold text-primary">{t("progress", { count: total, total: places.length })}</p>
            <progress aria-label={t("map")} value={total} max={places.length} className="w-full accent-primary" />
            <h2 className="text-2xl font-bold">{selected.name}</h2>
            <p>
              {selected.area} · {current.visits[selected.id] ? formatDate(current.visits[selected.id]) : t("locked")}
            </p>
            <Button size="xl" onClick={locate} disabled={busy}>
              {t(busy ? "busy" : "check")}
            </Button>
            <p role="status">{message}</p>
            <Link
              className="text-primary underline"
              href={selected.destination ? "/destinations/" + selected.destination : "/tours"}
            >
              {selected.destination ? t("visit") : findTour("find")}
            </Link>
            <div className="flex flex-wrap items-center gap-3 border-t pt-3">
              <Portrait size={32} avatar={current.avatar} />
              <Link href="/explore/character" className="underline">
                {current.avatar.name || t("character")}
              </Link>
              <Link href="/explore/ranking" className="underline">
                {t("ranking")}
              </Link>
            </div>
            {user && <p>{ownRank ? t("yourRank", { rank: ownRank }) : t("first")}</p>}
            {!user && (
              <Link
                className="text-sm text-primary underline"
                href={{ pathname: "/login", query: { callbackUrl: localizePath("/explore", locale) } }}
              >
                {t("guest")}
              </Link>
            )}
            {demo && (
              <details>
                <summary className="cursor-pointer text-sm">{t("demoHint")}</summary>
                <Button type="button" variant="outline" className="mt-2" onClick={() => unlock(selected.id)}>
                  {t("demo")}
                </Button>
              </details>
            )}
          </PanelBody>
        </Panel>
      </div>
      <section>
        <h2 className="text-2xl font-bold">{t("region")}</h2>
        <p className="mb-4 text-muted-foreground">{t("head")}</p>
        <div className="grid gap-4 md:grid-cols-3">
          {(["bac", "trung", "nam"] as const).map((region) => {
            const landmarks = places.filter((place) => place.region === region);
            const visited = landmarks.filter((place) => current.visits[place.id]).length;
            return (
              <Panel key={region}>
                <PanelBody>
                  <h3 className="font-bold">{t(region)}</h3>
                  <p className="text-sm text-muted-foreground">
                    {t("progress", { count: visited, total: landmarks.length })}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {landmarks.map((p) => (
                      <Chip
                        key={p.id}
                        selected={p.id === chosen}
                        onClick={() => {
                          setChosen(p.id);
                          document.getElementById("selected-place")?.scrollIntoView({ block: "nearest" });
                        }}
                      >
                        {p.name}
                        {current.visits[p.id] && <span className="ml-1">✓ {formatDate(current.visits[p.id])}</span>}
                      </Chip>
                    ))}
                  </div>
                </PanelBody>
              </Panel>
            );
          })}
        </div>
      </section>
      <p className="text-sm text-muted-foreground">{t("memory")}</p>
      {total > 0 && (
        <Button
          variant="outline"
          onClick={() => {
            if (window.confirm(t("confirm"))) {
              update((p) => ({ ...empty, avatar: p.avatar }));
              setMessage("");
            }
          }}
        >
          {t("reset")}
        </Button>
      )}
    </>
  );
}
