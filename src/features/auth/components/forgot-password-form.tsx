"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { useMemo } from "react";
import { useForm } from "react-hook-form";

import { useApiErrorMessage } from "@/shared/hooks/use-api-error-message";
import { Button } from "@/shared/ui/button";
import { FieldGroup } from "@/shared/ui/field";
import { TextField } from "@/shared/ui/form/form-fields";
import { TextLink } from "@/shared/ui/text-link";

import { useForgotPassword } from "../api/auth-api";
import { createForgotPasswordSchema, type ForgotPasswordValues } from "../types/schemas";

export function ForgotPasswordForm() {
  const t = useTranslations("auth.forgot");
  const tv = useTranslations("validation");
  const errorMessage = useApiErrorMessage();
  const mutation = useForgotPassword();
  const schema = useMemo(() => createForgotPasswordSchema(tv), [tv]);
  const form = useForm<ForgotPasswordValues>({ resolver: zodResolver(schema), defaultValues: { email: "" } });

  if (mutation.isSuccess) {
    return (
      <div className="space-y-4">
        <p role="status" className="rounded-lg bg-accent p-3 text-sm text-accent-foreground">
          {t("sent")}
        </p>
        <TextLink href="/login" className="text-sm font-medium">
          {t("backToLogin")}
        </TextLink>
      </div>
    );
  }

  return (
    <form
      onSubmit={form.handleSubmit((values) => mutation.mutateAsync(values.email).catch(() => undefined))}
      noValidate
    >
      <FieldGroup>
        {mutation.isError ? (
          <p role="alert" className="text-sm text-destructive">
            {errorMessage(mutation.error)}
          </p>
        ) : null}
        <TextField control={form.control} name="email" type="email" label={t("email")} autoComplete="email" required />
        <Button type="submit" size="lg" className="h-10 w-full" disabled={mutation.isPending}>
          {t("submit")}
        </Button>
        <TextLink href="/login" className="text-center text-sm font-medium">
          {t("backToLogin")}
        </TextLink>
      </FieldGroup>
    </form>
  );
}
