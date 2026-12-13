"use client";

import { usePathname } from "next/navigation";
import { PageLoading } from "@/components/common/PageLoading";
import { ActivitiesHeader } from "@/features/prototype/ActivitiesHeader";

export default function Loading() {
  if (usePathname() !== "/activities") return <PageLoading />;
  return (
    <div className="j-quest-page">
      <ActivitiesHeader>
        <p role="status">Loading activities…</p>
      </ActivitiesHeader>
    </div>
  );
}
