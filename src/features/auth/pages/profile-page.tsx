"use client";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/shared/i18n/navigation";
import { useContactProfile } from "@/shared/hooks/use-contact-profile";
import { Input } from "@/shared/ui/input";
import { Button } from "@/shared/ui/button";
import { PageHeader } from "@/shared/ui/page-header";
export function ProfilePage() {
  const { profile, save } = useContactProfile(),
    t = useTranslations("profile"),
    r = useTranslations("reservation"),
    c = useTranslations("common");
  const [saved, setSaved] = useState(false);
  return (
    <>
      <PageHeader title={t("title")} description={t("hint")} />
      {profile && (
        <form
          className="grid max-w-md gap-4"
          onChange={() => setSaved(false)}
          onSubmit={(e) => {
            e.preventDefault();
            const values = new FormData(e.currentTarget);
            save({ name: String(values.get("name")).trim(), phone: String(values.get("phone")).trim() });
            setSaved(true);
          }}
        >
          <label>
            {r("name")}
            <Input required name="name" autoComplete="name" maxLength={100} defaultValue={profile.name} />
          </label>
          <label>
            {r("phone")}
            <Input name="phone" autoComplete="tel" type="tel" pattern="0[0-9]{9}" defaultValue={profile.phone} />
          </label>
          <Button>{c("save")}</Button>
        </form>
      )}
      {saved && <p role="status">{t("saved")}</p>}
      <Link href="/account/bookings" className="underline">
        {t("skip")}
      </Link>
    </>
  );
}
