"use client";
import { useState, type ReactNode } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/shared/i18n/navigation";
import { Button } from "@/shared/ui/button";
import { Callout } from "@/shared/ui/callout";
import { NativeSelect, NativeSelectOption } from "@/shared/ui/native-select";
import { Panel, PanelBody, PanelHeader } from "@/shared/ui/panel";
import { Price, PriceTotal } from "@/shared/ui/price";
import { QuantityStepper } from "@/shared/ui/quantity-stepper";
import { SeatAvailability } from "@/shared/ui/seat-availability";
import { ContentSection } from "@/shared/ui/section";
import { formatCurrency, formatDate } from "@/shared/utils/format";
import { bookableDepartures, departureRates, MAX_GUESTS } from "@/shared/utils/tour-pricing";

type Trip = {
  id: string;
  pricePerAdult: number;
  pricePerChild: number;
  departures: { date: string; seatsLeft: number; pricePerAdult?: number }[];
};
export function DeparturePicker({
  tour,
  earliest,
  requestedDate,
  info,
  terms,
}: {
  tour: Trip;
  earliest: string;
  requestedDate?: string;
  info: ReactNode;
  terms: ReactNode;
}) {
  const t = useTranslations("tourDetail");
  const b = useTranslations("bookings.form");
  const locale = useLocale();
  const available = bookableDepartures(tour.departures, earliest);
  const [date, setDate] = useState(available.find((d) => d.date === requestedDate)?.date ?? available[0]?.date ?? "");
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const selected = available.find((d) => d.date === date);
  const rates = departureRates(tour, date);
  const over = !!selected && adults + children > selected.seatsLeft;
  return (
    <div className="grid items-start gap-7 lg:grid-cols-[minmax(0,1fr)_minmax(300px,360px)]">
      <div className="min-w-0">
        {info}
        <ContentSection title={t("departures")}>
          {tour.departures.length > 0 && (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr>
                    {(["date", "seats", "adultRate", "select"] as const).map((k) => (
                      <th key={k} scope="col" className="py-2 pr-2">
                        {t(k)}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tour.departures.map((d) => (
                    <tr key={d.date} className="border-t">
                      <th scope="row" className="py-3 pr-2">
                        {formatDate(d.date)}
                      </th>
                      <td>
                        <SeatAvailability seatsLeft={d.seatsLeft} />
                      </td>
                      <td>{formatCurrency(d.pricePerAdult ?? tour.pricePerAdult, locale)}</td>
                      <td>
                        {d.date >= earliest && d.seatsLeft > 0 ? (
                          <Button
                            size="sm"
                            variant={date === d.date ? "default" : "outline"}
                            aria-pressed={date === d.date}
                            onClick={() => setDate(d.date)}
                          >
                            {t(date === d.date ? "selected" : "select")}
                          </Button>
                        ) : (
                          <span>{t("closed")}</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </ContentSection>
        {terms}
      </div>
      <Panel sticky elevated id="booking" className="scroll-mt-36">
        <PanelHeader>
          <h2 className="font-semibold">{t("adultRate")}</h2>
          <Price amount={rates.adult} size="lg" />
        </PanelHeader>
        <PanelBody>
          {selected ? (
            <>
              <label className="grid gap-2 font-semibold">
                {t("date")}
                <NativeSelect value={date} onChange={(e) => setDate(e.target.value)}>
                  {available.map((d) => (
                    <NativeSelectOption key={d.date} value={d.date}>
                      {formatDate(d.date)}
                    </NativeSelectOption>
                  ))}
                </NativeSelect>
              </label>
              <SeatAvailability seatsLeft={selected.seatsLeft} />
              <QuantityStepper
                label={b("adults")}
                hint={t("adultAge")}
                min={1}
                max={MAX_GUESTS - children}
                value={adults}
                onChange={setAdults}
              />
              <QuantityStepper
                label={b("children")}
                hint={t("childAge", { price: formatCurrency(rates.child, locale) })}
                max={MAX_GUESTS - adults}
                value={children}
                onChange={setChildren}
              />
              {over && <Callout title={t("over", { seats: selected.seatsLeft })} tone="warning" />}
              <PriceTotal label={b("estimatedTotal")} amount={adults * rates.adult + children * rates.child} />
              {over ? (
                <Button disabled>{t("request")}</Button>
              ) : (
                <Button size="xl" asChild>
                  <Link
                    href={{
                      pathname: "/bookings/request",
                      query: { tourId: tour.id, departureDate: date, adults, children },
                    }}
                  >
                    {t("request")}
                  </Link>
                </Button>
              )}
              <p className="text-sm text-muted-foreground">{t("followup")}</p>
            </>
          ) : (
            <p>{t("empty")}</p>
          )}
        </PanelBody>
      </Panel>
    </div>
  );
}
