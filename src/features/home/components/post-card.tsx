import { useTranslations } from "next-intl";

import { MediaCard, MediaCardTitle } from "@/shared/ui/media-card";
import { MetaList } from "@/shared/ui/meta-list";
import { Scene } from "@/shared/ui/scene";
import { formatDate } from "@/shared/utils/format";

import type { HomePost } from "../types/home";

export function PostCard({ post, index }: { post: HomePost; index: number }) {
  const t = useTranslations("home");
  const headingId = `home-post-${post.id}`;
  return (
    <MediaCard
      href={`/guides/${post.id}`}
      labelledBy={headingId}
      tag={post.category}
      media={<Scene destinationId={post.destinationId} variant={(index + 1) % 3} uid={headingId} />}
    >
      <MediaCardTitle id={headingId}>{post.title}</MediaCardTitle>
      <p className="m-0 text-sm text-muted-foreground">{post.summary}</p>
      <MetaList className="mt-auto">
        <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
        {t("readingTime", { minutes: post.readingMinutes })}
      </MetaList>
    </MediaCard>
  );
}
