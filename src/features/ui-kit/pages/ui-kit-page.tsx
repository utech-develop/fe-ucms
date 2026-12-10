import type { ReactNode } from "react";

import { Breadcrumb } from "@/shared/ui/breadcrumb";
import { Button } from "@/shared/ui/button";
import { Callout } from "@/shared/ui/callout";
import { Chip, ChipGroup } from "@/shared/ui/chip";
import { FactGrid, KeyValueList } from "@/shared/ui/fact-grid";
import { EmptyState } from "@/shared/ui/feedback/states";
import { Input } from "@/shared/ui/input";
import { Label } from "@/shared/ui/label";
import { ListRow } from "@/shared/ui/list-row";
import { MediaCard, MediaCardFooter, MediaCardTitle } from "@/shared/ui/media-card";
import { MetaList } from "@/shared/ui/meta-list";
import { Monogram } from "@/shared/ui/monogram";
import { NativeSelect, NativeSelectOption } from "@/shared/ui/native-select";
import { SearchableSelect } from "@/shared/ui/searchable-select";
import { OverlayTile } from "@/shared/ui/overlay-tile";
import { PageHeader } from "@/shared/ui/page-header";
import { Panel, PanelBody, PanelHeader, PanelMedia } from "@/shared/ui/panel";
import { Price, PriceTotal } from "@/shared/ui/price";
import { Scene } from "@/shared/ui/scene";
import { SeatAvailability } from "@/shared/ui/seat-availability";
import { ContentSection, Section } from "@/shared/ui/section";
import { StatusSteps } from "@/shared/ui/status-steps";
import { Tag } from "@/shared/ui/tag";
import { TextLink } from "@/shared/ui/text-link";
import { Textarea } from "@/shared/ui/textarea";
import { Timeline } from "@/shared/ui/timeline";
import { VerifiedBadge } from "@/shared/ui/verified-badge";

import { BookingBoxDemo } from "../components/booking-box-demo";
import { SAMPLE } from "../data/samples";

/** Labelled specimen. Names are component names, as a developer would search for them. */
function Specimen({ name, children }: { name: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <code className="text-[13px] text-muted-foreground">{name}</code>
      {children}
    </div>
  );
}

function OperatorLine() {
  return (
    <span className="flex flex-wrap items-center gap-2.5">
      <Monogram text={SAMPLE.operator.short} color={SAMPLE.operator.color} size="sm" />
      <span className="font-semibold">{SAMPLE.operator.name}</span>
      <VerifiedBadge>{SAMPLE.verified}</VerifiedBadge>
    </span>
  );
}

/**
 * Catalogue of the shared components drawn from the Ovenote prototype, with
 * prototype content. Development only: the route returns 404 in production.
 */
export function UiKitPage() {
  return (
    <>
      <div className="site-wrap space-y-6 pt-8">
        <Breadcrumb items={[{ label: "Tour", href: "/tours" }, { label: SAMPLE.destination.name }]} />
        <PageHeader title="UI kit" description="src/shared/ui" />
      </div>

      <Section title="Actions" action={<TextLink href="/">TextLink ›</TextLink>}>
        <div className="flex flex-wrap items-center gap-3">
          <Button size="xl">Button xl</Button>
          <Button size="xl" variant="outline">
            outline xl
          </Button>
          <Button>default</Button>
          <Button variant="outline">outline</Button>
          <Button variant="ghost">ghost</Button>
          <Button disabled>disabled</Button>
        </div>
      </Section>

      <Section tone="alt" title="Form fields">
        <div className="grid gap-6 min-[761px]:grid-cols-3">
          <Specimen name="Input">
            <Label htmlFor="kit-input">Label</Label>
            <Input id="kit-input" placeholder="0912345678" />
            <Input aria-label="Input invalid" aria-invalid defaultValue="091" />
          </Specimen>
          <Specimen name="NativeSelect">
            <NativeSelect aria-label="NativeSelect" className="w-full" defaultValue="">
              <NativeSelectOption value="">{SAMPLE.chips[0]}</NativeSelectOption>
              <NativeSelectOption value="1">{SAMPLE.destination.name}</NativeSelectOption>
            </NativeSelect>
            <NativeSelect aria-label="NativeSelect plain" variant="plain" className="w-full" defaultValue="">
              <NativeSelectOption value="">variant=&quot;plain&quot;</NativeSelectOption>
            </NativeSelect>
          </Specimen>
          <Specimen name="SearchableSelect">
            <SearchableSelect aria-label="SearchableSelect" className="w-full" defaultValue="">
              <NativeSelectOption value="">{SAMPLE.chips[0]}</NativeSelectOption>
              <NativeSelectOption value="1">{SAMPLE.destination.name}</NativeSelectOption>
            </SearchableSelect>
          </Specimen>
          <Specimen name="Textarea">
            <Textarea aria-label="Textarea" rows={3} />
          </Specimen>
          <Specimen name="Chip / ChipGroup">
            <ChipGroup label="Chip">
              {SAMPLE.chips.map((chip, index) => (
                <Chip key={chip} selected={index === 0}>
                  {chip}
                </Chip>
              ))}
            </ChipGroup>
          </Specimen>
        </div>
      </Section>

      <Section title="Labels and values">
        <div className="grid gap-8 min-[761px]:grid-cols-3">
          <Specimen name="Tag · MetaList · VerifiedBadge · Monogram">
            <Tag className="w-fit border">{SAMPLE.tourType}</Tag>
            <MetaList>{SAMPLE.meta}</MetaList>
            <OperatorLine />
            <span className="flex items-end gap-3">
              {(["xs", "sm", "md", "lg"] as const).map((size) => (
                <Monogram key={size} text={SAMPLE.operator.short} color={SAMPLE.operator.color} size={size} />
              ))}
            </span>
          </Specimen>
          <Specimen name="Price · PriceTotal">
            <Price amount={890_000} from />
            <Price amount={2_890_000} from size="md" />
            <Price amount={3_290_000} size="lg" />
            <PriceTotal label="PriceTotal" amount={6_580_000} />
          </Specimen>
          <Specimen name="SeatAvailability">
            <SeatAvailability seatsLeft={18} />
            <SeatAvailability seatsLeft={2} />
            <SeatAvailability seatsLeft={0} />
          </Specimen>
        </div>
      </Section>

      <Section tone="alt" title="Cards">
        <div className="grid gap-5 min-[601px]:grid-cols-2 min-[961px]:grid-cols-3">
          <Specimen name="MediaCard">
            <MediaCard
              href="/tours"
              labelledBy="kit-card"
              tag={SAMPLE.tourType}
              media={<Scene destinationId="halong" variant={1} uid="kit-card" />}
            >
              <MediaCardTitle id="kit-card">{SAMPLE.tourTitle}</MediaCardTitle>
              <MetaList>{SAMPLE.meta.slice(0, 2)}</MetaList>
              <MediaCardFooter>
                <SeatAvailability seatsLeft={6} />
                <Price amount={3_290_000} from className="text-right" />
              </MediaCardFooter>
            </MediaCard>
          </Specimen>
          <Specimen name="OverlayTile">
            <OverlayTile
              href="/tours?destination=sapa"
              media={<Scene destinationId="halong" uid="kit-tile" />}
              title={SAMPLE.destination.name}
              subtitle={SAMPLE.destination.subtitle}
              className="max-w-[200px]"
            />
          </Specimen>
          <Specimen name="Scene">
            <div className="grid grid-cols-3 gap-2">
              {["halong", "sapa", "hoian", "dalat", "phuquoc", "hanoi"].map((key) => (
                <div key={key} className="aspect-[16/10] overflow-hidden rounded-md">
                  <Scene destinationId={key} uid={`kit-${key}`} />
                </div>
              ))}
            </div>
          </Specimen>
        </div>
        <div className="mt-8">
          <Specimen name="ListRow">
            <ListRow
              labelledBy="kit-row"
              media={<Scene destinationId="hanoi" uid="kit-row" />}
              aside={
                <>
                  <SeatAvailability seatsLeft={18} />
                  <Price amount={890_000} from size="md" />
                </>
              }
            >
              <span className="text-sm text-muted-foreground">{SAMPLE.tourType}</span>
              <h3 id="kit-row" className="text-xl leading-[1.3] font-bold">
                {SAMPLE.tourTitle}
              </h3>
              <MetaList>{SAMPLE.meta}</MetaList>
              <OperatorLine />
            </ListRow>
          </Specimen>
        </div>
      </Section>

      <Section title="Details">
        <div className="grid gap-8 min-[961px]:grid-cols-[minmax(0,1fr)_360px]">
          <div>
            <Specimen name="FactGrid">
              <FactGrid items={[...SAMPLE.facts]} />
            </Specimen>
            <ContentSection title="ContentSection + Timeline" className="mt-6">
              <Timeline stops={SAMPLE.itinerary.map((stop) => ({ title: stop.title, entries: [...stop.entries] }))} />
            </ContentSection>
            <ContentSection title="Callout">
              <div className="flex flex-col gap-4">
                <Callout title={SAMPLE.callout.title} action={<Button size="xl">Button</Button>}>
                  {SAMPLE.callout.text}
                </Callout>
                <Callout tone="warning" title={SAMPLE.warning.title}>
                  {SAMPLE.warning.text}
                </Callout>
              </div>
            </ContentSection>
            <ContentSection title="EmptyState boxed">
              <EmptyState
                boxed
                title={SAMPLE.empty.title}
                description={SAMPLE.empty.text}
                action={<Button size="xl">Button</Button>}
              />
            </ContentSection>
          </div>
          <div className="flex flex-col gap-6">
            <Specimen name="Panel · QuantityStepper">
              <BookingBoxDemo />
            </Specimen>
            <Specimen name="Panel + PanelMedia · KeyValueList">
              <Panel className="max-w-[360px]">
                <PanelMedia>
                  <Scene destinationId="halong" variant={1} uid="kit-stub" />
                </PanelMedia>
                <PanelBody className="gap-2">
                  <b>{SAMPLE.tourTitle}</b>
                  <KeyValueList items={[...SAMPLE.summary]} />
                  <PriceTotal label="PriceTotal" amount={6_580_000} />
                </PanelBody>
              </Panel>
            </Specimen>
            <Specimen name="Panel ticket · StatusSteps">
              <Panel className="max-w-[360px]">
                <PanelHeader className="p-7">
                  <span className="text-2xl font-extrabold tracking-[0.02em] text-primary tabular-nums">
                    {SAMPLE.ticketCode}
                  </span>
                </PanelHeader>
                <PanelBody divider="dashed" className="px-7">
                  <StatusSteps steps={[...SAMPLE.steps]} current={2} />
                </PanelBody>
              </Panel>
            </Specimen>
          </div>
        </div>
      </Section>
    </>
  );
}
