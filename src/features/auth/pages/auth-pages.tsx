import { getTranslations } from "next-intl/server";
import { Suspense, type ReactNode } from "react";

import { PageHeader } from "@/shared/ui/page-header";

import { ChangePasswordForm } from "../components/change-password-form";
import { ForgotPasswordForm } from "../components/forgot-password-form";
import { LoginForm } from "../components/login-form";
import { ResetPasswordForm } from "../components/reset-password-form";

function CardHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="mb-6 space-y-1">
      <h1 className="font-heading text-2xl font-bold">{title}</h1>
      <p className="text-sm text-muted-foreground">{subtitle}</p>
    </div>
  );
}

export async function LoginPage({ hint }: { hint?: ReactNode }) {
  const t = await getTranslations("auth.login");
  return (
    <>
      <CardHeader title={t("title")} subtitle={t("subtitle")} />
      <Suspense>
        <LoginForm />
      </Suspense>
      {hint ? <p className="mt-6 rounded-lg bg-muted p-3 text-xs text-muted-foreground">{hint}</p> : null}
    </>
  );
}

export async function ForgotPasswordPage() {
  const t = await getTranslations("auth.forgot");
  return (
    <>
      <CardHeader title={t("title")} subtitle={t("subtitle")} />
      <ForgotPasswordForm />
    </>
  );
}

export async function ResetPasswordPage() {
  const t = await getTranslations("auth.reset");
  return (
    <>
      <CardHeader title={t("title")} subtitle={t("subtitle")} />
      <Suspense>
        <ResetPasswordForm />
      </Suspense>
    </>
  );
}

export async function ChangePasswordPage() {
  const t = await getTranslations("auth.changePassword");
  return (
    <>
      <PageHeader title={t("title")} description={t("subtitle")} />
      <ChangePasswordForm />
    </>
  );
}
