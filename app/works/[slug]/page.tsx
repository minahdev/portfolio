import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { WorkDetailView } from "@/components/detail/WorkDetail";
import { getWork, site, works, type WorkSlug } from "@/lib/content";

/** works 에 없는 주소는 404 — 빌드 때 두 페이지만 미리 만든다 */
export const dynamicParams = false;

export function generateStaticParams(): { slug: WorkSlug }[] {
  return works.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata(props: PageProps<"/works/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const work = getWork(slug);
  if (!work) return {};
  const title = `${work.title} · ${site.name} 포트폴리오`;
  return {
    title,
    description: work.tagline,
    openGraph: { title, description: work.tagline, url: `/works/${work.slug}` },
  };
}

export default async function Page(props: PageProps<"/works/[slug]">) {
  const { slug } = await props.params;
  const work = getWork(slug);
  if (!work) notFound();
  return <WorkDetailView work={work} />;
}
