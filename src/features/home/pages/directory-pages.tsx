import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { Link } from "@/shared/i18n/navigation";
import { Callout } from "@/shared/ui/callout";
import { siteConfig } from "@/shared/config/site";
import { Breadcrumb } from "@/shared/ui/breadcrumb";
import { PageHeader } from "@/shared/ui/page-header";
import { Scene } from "@/shared/ui/scene";
import { MediaCard, MediaCardTitle } from "@/shared/ui/media-card";
import { VerifiedBadge } from "@/shared/ui/verified-badge";
import { Monogram } from "@/shared/ui/monogram";
import { SectionHeader } from "@/shared/ui/section";
import { Chip } from "@/shared/ui/chip";
import { EmptyState } from "@/shared/ui/feedback/states";
import { formatDate } from "@/shared/utils/format";
import { homeServerApi } from "../api/home.server";
import { PostCard } from "../components/post-card";
import { OperatorCard } from "../components/operator-card";
import { UpcomingTourCard } from "../components/upcoming-tour-card";

const grid = "grid gap-5 sm:grid-cols-2 lg:grid-cols-3";
export type Directory = "destinations" | "guides" | "operators";

export async function DirectoryPage({ kind, category }: { kind: Directory; category?: string }) {
  // Only the list this page shows is read: destinations and guides may come from the backend.
  const [t, destinations, posts, operators] = await Promise.all([
    getTranslations(),
    kind === "destinations" ? homeServerApi.destinations() : [],
    kind === "guides" ? homeServerApi.guides() : [],
    kind === "operators" ? homeServerApi.operators() : [],
  ]);
  const categories = [...new Set(posts.map((p) => p.category).filter(Boolean))];
  const visiblePosts = posts.filter((p) => !categories.includes(category ?? "") || p.category === category);
  const isEmpty = { destinations, operators, guides: visiblePosts }[kind].length === 0;
  return (
    <>
      <PageHeader
        title={t(`directory.${kind}`)}
        description={kind === "operators" ? t("directory.verifiedInfo") : undefined}
      />
      {kind === "guides" && (
        <div className="flex flex-wrap gap-2">
          {["", ...categories].map((c) => (
            <Chip key={c} asChild selected={c === (categories.includes(category ?? "") ? category : "")}>
              <Link href={{ pathname: "/guides", query: c ? { category: c } : {} }}>{c || t("directory.all")}</Link>
            </Chip>
          ))}
        </div>
      )}
      {isEmpty ? (
        <EmptyState boxed title={t("directory.emptyList")} />
      ) : (
        <div className={grid}>
          {kind === "destinations"
            ? destinations.map((d) => (
                <MediaCard key={d.id} href={`/destinations/${d.id}`} media={<Scene destinationId={d.id} uid={d.id} />}>
                  <MediaCardTitle>{d.name}</MediaCardTitle>
                  <p>{t("home.destinationMeta", { count: d.tourCount, area: d.area })}</p>
                  <p className="text-muted-foreground">{d.intro}</p>
                </MediaCard>
              ))
            : kind === "operators"
              ? operators.map((o) => <OperatorCard key={o.id} operator={o} />)
              : visiblePosts.map((p, i) => <PostCard key={p.id} post={p} index={i} />)}
        </div>
      )}
      {kind === "operators" && (
        <Callout
          title={t("directory.partner")}
          action={
            <a className="font-bold text-primary underline" href={"tel:" + siteConfig.hotline.replaceAll(" ", "")}>
              {t("directory.contact", { phone: siteConfig.hotline })}
            </a>
          }
        >
          {t("directory.partnerHelp")}
        </Callout>
      )}
    </>
  );
}
export async function directoryItem(kind: Directory, id: string) {
  if (kind === "guides") return homeServerApi.guide(id);
  if (kind === "operators") return (await homeServerApi.operators()).find((o) => o.id === id) ?? null;
  return homeServerApi.destination(id);
}
export async function DirectoryDetail({ kind, id }: { kind: Directory; id: string }) {
  const [t, item] = await Promise.all([getTranslations(), directoryItem(kind, id)]);
  if (!item) notFound();
  const title = "title" in item ? item.title : item.name;
  const dest = "destinationId" in item ? item.destinationId : id;
  const related =
    kind === "destinations"
      ? []
      : await homeServerApi.related(
          kind === "operators" ? "operatorId" : "destinationId",
          kind === "operators" ? id : dest,
        );
  return (
    <>
      <Breadcrumb items={[{ label: t(`nav.${kind}`), href: "/" + kind }, { label: title }]} />
      {"shortName" in item ? (
        <section className="space-y-4 rounded-xl border bg-accent p-6">
          <Monogram text={item.shortName} color={item.brandColor} />
          <PageHeader title={title} description={item.about} />
          <p>
            {item.city} · {t("directory.since", { year: item.since })}
          </p>
          {item.licenceVerified && <VerifiedBadge>{t("home.licenceVerified")}</VerifiedBadge>}
          <a className="block font-semibold text-primary underline" href={"tel:" + item.hotline.replaceAll(" ", "")}>
            {t("directory.contact", { phone: item.hotline })}
          </a>
        </section>
      ) : (
        <section className="grid items-center gap-6 md:grid-cols-2">
          <div className="space-y-3">
            {("category" in item ? item.category : item.area) && (
              <p className="text-sm font-semibold text-primary">{"category" in item ? item.category : item.area}</p>
            )}
            <PageHeader title={title} description={"summary" in item ? item.summary : item.intro} />
            {"publishedAt" in item && (
              <p className="text-muted-foreground">
                {item.destinationName && (
                  <>
                    <Link className="text-primary underline" href={`/destinations/${dest}`}>
                      {item.destinationName}
                    </Link>
                    {" · "}
                  </>
                )}
                {formatDate(item.publishedAt)} · {t("home.readingTime", { minutes: item.readingMinutes })}
              </p>
            )}
          </div>
          <div className="h-52 overflow-hidden rounded-xl md:h-72">
            <Scene destinationId={dest} uid={id} />
          </div>
        </section>
      )}
      {"paragraphs" in item && (
        <article className="mx-auto max-w-prose space-y-4 py-4 text-lg leading-relaxed">
          {item.paragraphs.map((p, index) => (
            <p key={index}>{p}</p>
          ))}
        </article>
      )}
      {kind !== "destinations" && (
        <section>
          <SectionHeader title={t("directory.related")} />
          {related.length ? (
            <div className={grid}>
              {related.map((tour, index) => (
                <UpcomingTourCard key={tour.id} tour={tour} index={index} />
              ))}
            </div>
          ) : (
            <p>{t("directory.empty")}</p>
          )}
        </section>
      )}
    </>
  );
}
