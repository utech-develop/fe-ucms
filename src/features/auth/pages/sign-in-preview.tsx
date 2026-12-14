"use client";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/shared/i18n/navigation";
import { PageHeader } from "@/shared/ui/page-header";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
export function SignInPreview({ callbackUrl }: { callbackUrl: string }) {
  const t = useTranslations("authPreview"),
    r = useTranslations("reservation");
  const [step, setStep] = useState<"pick" | "consent" | "otp" | "profile" | "done">("pick"),
    [provider, setProvider] = useState(""),
    [phone, setPhone] = useState(""),
    [wrong, setWrong] = useState(false);
  const title =
    step === "pick"
      ? t("method")
      : step === "consent"
        ? t("go", { provider })
        : step === "otp"
          ? t("otp")
          : step === "profile"
            ? t("finish")
            : t("done");
  return (
    <div className="space-y-5">
      <PageHeader title={title} description={t("description")} />
      {step === "pick" && (
        <>
          {["Google", "Facebook", "Zalo"].map((name) => (
            <Button
              variant="outline"
              className="w-full"
              key={name}
              onClick={() => {
                setProvider(name);
                setStep("consent");
              }}
            >
              {t("go", { provider: name })}
            </Button>
          ))}
          <form
            className="grid gap-3 border-t pt-4"
            onSubmit={(e) => {
              e.preventDefault();
              setWrong(false);
              setStep("otp");
            }}
          >
            <label>
              {t("phone")}
              <Input
                required
                type="tel"
                pattern="0[0-9]{9}"
                maxLength={10}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </label>
            <Button>{t("sms")}</Button>
          </form>
        </>
      )}
      {step === "consent" && (
        <>
          <p>{t("consent", { provider })}</p>
          <Button onClick={() => setStep("profile")}>{t("allow")}</Button>
        </>
      )}
      {step === "otp" && (
        <form
          className="grid gap-3"
          onSubmit={(e) => {
            e.preventDefault();
            if (new FormData(e.currentTarget).get("otp") === "123456") setStep("profile");
            else setWrong(true);
          }}
        >
          <p>{t("hint", { phone })}</p>
          <label>
            {t("otp")}
            <Input inputMode="numeric" autoComplete="off" name="otp" required maxLength={6} pattern="[0-9]{6}" />
          </label>
          {wrong && <p role="alert">{t("wrong")}</p>}
          <Button>{t("confirm")}</Button>
        </form>
      )}
      {step === "profile" && (
        <form
          className="grid gap-3"
          onSubmit={(e) => {
            e.preventDefault();
            setStep("done");
          }}
        >
          <label>
            {r("name")}
            <Input required maxLength={100} />
          </label>
          <label>
            {r("phone")}
            <Input type="tel" pattern="0[0-9]{9}" defaultValue={phone} />
          </label>
          <Button>{t("finish")}</Button>
          <Button type="button" variant="outline" onClick={() => setStep("done")}>
            {t("skip")}
          </Button>
        </form>
      )}
      {step !== "pick" && step !== "done" && (
        <Button variant="ghost" onClick={() => setStep("pick")}>
          {t("back")}
        </Button>
      )}
      <Link className="block text-primary underline" href={{ pathname: "/login", query: { callbackUrl } }}>
        {t("actual")}
      </Link>
    </div>
  );
}
