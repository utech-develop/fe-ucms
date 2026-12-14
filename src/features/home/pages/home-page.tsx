import { useTranslations } from "next-intl";

import { OverlayTile } from "@/shared/ui/overlay-tile";
import { Scene } from "@/shared/ui/scene";
import { Section } from "@/shared/ui/section";
import { TextLink } from "@/shared/ui/text-link";
import { todayIso } from "@/shared/utils/format";

import { homeServerApi } from "../api/home.server";
import { HeroSearchForm } from "../components/hero-search-form";
import { OperatorCard } from "../components/operator-card";
import { PostCard } from "../components/post-card";
import { UpcomingTourCard } from "../components/upcoming-tour-card";
import { upcomingMonths, type HomeData } from "../types/home";

const STEPS = [1, 2, 3] as const;

/** Server Component: the catalogue is in the HTML for search engines and link previews. */
export async function HomePage() {
  const data = await homeServerApi.load();
  return <HomeView data={data} months={upcomingMonths(todayIso())} />;
}

function HomeView({ data, months }: { data: HomeData; months: ReturnType<typeof upcomingMonths> }) {
  const t = useTranslations("home");
  const directory = useTranslations("directory");
  const nav = useTranslations("nav");
  const { destinations, upcoming, posts, operators } = data;

  return (
    <>
      <section className="relative flex min-h-130 items-end overflow-hidden text-foreground">
        <div className="absolute inset-0">
          <Scene destinationId="halong" variant={1} uid="hero" />
          <div className="absolute inset-0 bg-linear-to-b from-background/55 via-background/80 via-55% to-background" />
        </div>
        <div className="relative site-wrap flex flex-col gap-5.5 pb-10">
          <h1 className="max-w-[15em] text-[clamp(34px,5vw,52px)] font-bold">{t("heroTitle")}</h1>
          <p className="m-0 max-w-[36em] text-[17px] text-muted-foreground">{t("heroSubtitle")}</p>
          <HeroSearchForm destinations={destinations ?? []} months={months} />
        </div>
      </section>

      {destinations?.length ? (
        <Section title={t("popularTitle")} action={<TextLink href="/destinations">{directory("browse")}</TextLink>}>
          <ul className="grid grid-cols-3 gap-3 min-[961px]:grid-cols-6">
            {destinations.slice(0, 6).map((destination, index) => (
              <li key={destination.id}>
                <OverlayTile
                  href={`/destinations/${destination.id}`}
                  media={<Scene destinationId={destination.id} variant={index % 2} uid={`dest-${destination.id}`} />}
                  title={destination.name}
                  subtitle={t("destinationMeta", { count: destination.tourCount, area: destination.area })}
                />
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      {upcoming?.items.length ? (
        <Section
          tone="alt"
          title={t("upcomingTitle")}
          action={
            <TextLink href="/tours">
              {t("viewAllTours", { total: upcoming.total })} <span aria-hidden="true">›</span>
            </TextLink>
          }
        >
          <ul className="grid gap-5 min-[601px]:grid-cols-2 min-[961px]:grid-cols-3">
            {upcoming.items.map((tour, index) => (
              <li key={tour.id}>
                <UpcomingTourCard tour={tour} index={index} />
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      <Section title={t("stepsTitle")}>
        <ol className="m-0 grid list-none gap-6 p-0 min-[761px]:grid-cols-3">
          {STEPS.map((step) => (
            <li key={step} className="flex flex-col gap-1.5 border-t-2 border-primary pt-4">
              <b className="text-lg">{t(`step${step}Title`)}</b>
              <span className="text-muted-foreground">{t(`step${step}Text`)}</span>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="alt" title={nav("explore")} action={<TextLink href="/explore">{nav("explore")} →</TextLink>}>
        <p>{directory("mapHint")}</p>
      </Section>
      {posts?.length ? (
        <Section tone="alt" title={t("guidesTitle")} action={<TextLink href="/guides">{directory("browse")}</TextLink>}>
          <ul className="grid gap-5 min-[601px]:grid-cols-2 min-[961px]:grid-cols-3">
            {posts.map((post, index) => (
              <li key={post.id}>
                <PostCard post={post} index={index} />
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      {operators?.length ? (
        <Section title={t("operatorsTitle")} action={<TextLink href="/operators">{directory("browse")}</TextLink>}>
          <ul className="grid grid-cols-2 gap-4 min-[961px]:grid-cols-4">
            {operators.map((operator) => (
              <li key={operator.id}>
                <OperatorCard operator={operator} />
              </li>
            ))}
          </ul>
        </Section>
      ) : null}
    </>
  );
}
