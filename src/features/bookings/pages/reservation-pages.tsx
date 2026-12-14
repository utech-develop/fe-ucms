"use client";
import { useState, type FormEvent } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useTranslations, useLocale } from "next-intl";
import { useContactProfile } from "@/shared/hooks/use-contact-profile";
import { Link } from "@/shared/i18n/navigation";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { ReservationContactForm } from "../components/reservation-contact-form";
import { useCurrentUser } from "@/shared/auth";
import { LoadingState } from "@/shared/ui/feedback/states";
import { Scene } from "@/shared/ui/scene";
import { Panel, PanelBody, PanelMedia } from "@/shared/ui/panel";
import { PageHeader } from "@/shared/ui/page-header";
import { StatusSteps } from "@/shared/ui/status-steps";
import { KeyValueList } from "@/shared/ui/fact-grid";
import { formatDate, formatCurrency } from "@/shared/utils/format";
import { PriceTotal } from "@/shared/ui/price";
import { bookingsApi, latestReceipt, type Receipt } from "../api/bookings-api";
import type { Selection } from "../api/reservation.server";

export function ReservationRequest({ trip }: { trip: Selection | null }) {
  const t = useTranslations("reservation"),
    b = useTranslations("bookings.form"),
    locale = useLocale();
  const common = useTranslations("common");
  const { user, status, profile } = useContactProfile();
  if (!trip)
    return (
      <>
        <PageHeader title={t("request")} description={t("choose")} />
        <Button asChild>
          <Link href="/tours">{t("find")}</Link>
        </Button>
      </>
    );
  return (
    <>
      <Link className="text-primary underline" href={`/tours/${trip.tourId}?departure=${trip.departureDate}`}>
        {t("back")}
      </Link>
      <PageHeader title={t("request")} />
      <div className="grid items-start gap-8 md:grid-cols-[1fr_minmax(280px,0.64fr)]">
        {status === "loading" || (user && !profile) ? (
          <LoadingState label={common("loading")} />
        ) : (
          <ReservationContactForm
            trip={trip}
            signedIn={!!user}
            name={profile?.name ?? user?.name ?? ""}
            phone={profile?.phone ?? ""}
            email={user?.email ?? ""}
          />
        )}

        <Panel className="max-md:order-first">
          <PanelMedia>
            <Scene uid="request" destinationId={trip.destinationId} />
          </PanelMedia>
          <PanelBody>
            <h2 className="text-xl font-bold">{trip.name}</h2>
            <p>
              {trip.operator} · {formatDate(trip.departureDate)}
            </p>
            <KeyValueList
              items={[
                { label: b("adults"), value: trip.adults + " × " + formatCurrency(trip.adult, locale) },
                { label: b("children"), value: trip.children + " × " + formatCurrency(trip.child, locale) },
              ]}
            />
            <PriceTotal label={b("estimatedTotal")} amount={trip.adults * trip.adult + trip.children * trip.child} />
          </PanelBody>
        </Panel>
      </div>
    </>
  );
}
export function Ticket({ result }: { result: Receipt }) {
  const t = useTranslations("reservation"),
    b = useTranslations("bookings.form");
  return (
    <Panel className="max-w-2xl">
      <PanelBody>
        <h2 className="text-xl font-bold">{result.tourName}</h2>
        <p>
          {result.code} · {formatDate(result.departureDate)} ·{" "}
          {t("group", { adults: result.adults, children: result.children })}
        </p>
        <p>
          {t("phone")} · {result.contactPhone}
        </p>
        <PriceTotal label={b("estimatedTotal")} amount={result.totalPrice} />
        {result.status === "cancelled" ? (
          <p>{t("cancelled")}</p>
        ) : (
          <StatusSteps
            steps={[
              { label: t("step0"), hint: t("wait") },
              { label: t("step1"), hint: t("transfer") },
              { label: t("step2"), hint: t("qrTiming") },
              { label: t("step3") },
            ]}
            current={result.progressStep}
          />
        )}
        <p>
          {t("optional")}{" "}
          <a className="text-primary underline" href={"tel:" + result.hotline.replaceAll(" ", "")}>
            {result.operator} · {result.hotline}
          </a>
        </p>
      </PanelBody>
    </Panel>
  );
}
export function LookupPage() {
  const t = useTranslations("reservation");
  const [result, setResult] = useState<Receipt | null | undefined>();
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    lookup.mutate({ code: String(form.get("code")), phone: String(form.get("phone")) });
  }
  const lookup = useMutation({
    mutationFn: ({ code, phone }: { code: string; phone: string }) => bookingsApi.lookup(code, phone),
    onSuccess: setResult,
  });
  return (
    <>
      <PageHeader title={t("lookup")} description={t("lookupHint")} />
      <form
        className="grid max-w-2xl gap-4 rounded-xl border p-5 sm:grid-cols-2"
        onSubmit={submit}
        onChange={() => setResult(undefined)}
      >
        <label>
          {t("code")}
          <Input name="code" required maxLength={32} />
        </label>
        <label>
          {t("phone")}
          <Input type="tel" name="phone" required maxLength={10} pattern="0[0-9]{9}" />
        </label>
        <Button disabled={lookup.isPending}>{t("lookup")}</Button>
        <p className="text-sm text-muted-foreground sm:col-span-2">{t("demo")}</p>
      </form>
      {result === null && <p role="status">{t("missing")}</p>}
      {result && <Ticket result={result} />}
    </>
  );
}
export function SentPage() {
  const common = useTranslations("common");
  const { user } = useCurrentUser();
  const t = useTranslations("reservation");
  const [message, setMessage] = useState<"copied" | "copyFail" | null>(null);
  // Read the browser-only receipt after hydration.
  const { data: result, isPending } = useReceipt();
  if (isPending) return <LoadingState label={common("loading")} />;
  if (!result) return <LookupPage />;
  return (
    <>
      <PageHeader title={t("sent")} description={t("hold")} />
      <div className="flex flex-wrap items-center gap-3">
        <strong className="text-2xl">{result.code}</strong>
        <Button
          variant="outline"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(result.code);
              setMessage("copied");
            } catch {
              setMessage("copyFail");
            }
          }}
        >
          {t("copy")}
        </Button>
        <span role="status">{message && t(message)}</span>
      </div>
      <Ticket result={result} />
      <p className="text-sm text-muted-foreground">{t("memory")}</p>
      <div className="flex flex-wrap gap-3">
        {user && (
          <Button variant="outline" asChild>
            <Link href="/account/bookings">{t("trips")}</Link>
          </Button>
        )}
        <Button asChild>
          <Link href="/bookings/lookup">{t("lookup")}</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/tours">{t("find")}</Link>
        </Button>
      </div>
    </>
  );
}
function useReceipt() {
  return useQuery({ queryKey: ["last-reservation"], queryFn: async () => latestReceipt(), gcTime: 0, staleTime: 0 });
}
