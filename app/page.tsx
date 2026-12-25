import HomeClient from "./HomeClient";
import { preloadHero } from "@/app/lib/preload";
import JsonLd from "@/app/components/JsonLd";
import { buildMetadata, websiteLd, faqLd } from "@/app/lib/seo";
import { pageSeo } from "@/app/data/pageSeo";
import { homeFaqs } from "@/app/data/seoCopy";

export const metadata = buildMetadata({ ...pageSeo["/"], path: "/" });

// Old WordPress links (/?p=1, /?p=3, /?page_id=3) go to the clean home page.
// This cannot be a vercel.json redirect: Vercel carries the query string over to the
// destination, so "/?p=1" -> "/" would become "/?p=1" again and loop forever.
const legacyWpRedirect =
  '/^[?&](p|page_id)=\\d+(&|$)/.test(location.search)&&location.replace("/")';

export default function Page() {
  preloadHero("kullu-valley");
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: legacyWpRedirect }} />
      <JsonLd data={[websiteLd(), faqLd(homeFaqs)]} />
      <HomeClient />
    </>
  );
}
