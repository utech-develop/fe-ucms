"use client";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "@/shared/i18n/navigation";
import { PageHeader } from "@/shared/ui/page-header";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { Chip } from "@/shared/ui/chip";
import { styles, type Avatar } from "../types/explorer";
import { Portrait } from "../components/avatar";
import { useProgress } from "../components/use-progress";
export function CharacterPage() {
  const { current, update, user } = useProgress();
  const router = useRouter();
  return (
    <Editor
      key={user?.id ?? "guest"}
      initial={current.avatar}
      save={(avatar) => {
        update((p) => ({ ...p, avatar }));
        router.push("/explore");
      }}
    />
  );
}
function Editor({ initial, save }: { initial: Avatar; save: (a: Avatar) => void }) {
  const t = useTranslations("exploration");
  const [draft, setDraft] = useState(initial);
  const fields = Object.keys(styles) as (keyof typeof styles)[];
  return (
    <>
      <PageHeader title={t("character")} />
      <div className="grid items-start gap-6 md:grid-cols-[1fr_2fr]">
        <figure className="grid justify-items-center gap-3 rounded-xl border bg-accent p-6 md:sticky md:top-24">
          <Portrait avatar={draft} size={140} />
          <figcaption>{draft.name || t("preview")}</figcaption>
        </figure>
        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            save({ ...draft, name: draft.name.trim() });
          }}
        >
          <label>
            {t("name")}
            <Input
              required
              pattern=".*\S.*"
              maxLength={32}
              value={draft.name}
              onChange={(e) => setDraft({ ...draft, name: e.target.value })}
            />
          </label>
          {fields.map((k) => (
            <fieldset key={k}>
              <legend className="mb-1 font-bold">{t(k)}</legend>
              <div className="flex flex-wrap gap-2">
                {styles[k].map((v) => (
                  <Chip key={v} selected={draft[k] === v} onClick={() => setDraft({ ...draft, [k]: v })}>
                    {t(v)}
                  </Chip>
                ))}
              </div>
            </fieldset>
          ))}
          <div className="flex gap-3">
            <Button>{t("save")}</Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                const options = Object.fromEntries(
                  fields.map((k) => [k, styles[k][Math.floor(Math.random() * styles[k].length)]]),
                );
                setDraft({ ...draft, ...options });
              }}
            >
              {t("random")}
            </Button>
          </div>
        </form>
      </div>
    </>
  );
}
