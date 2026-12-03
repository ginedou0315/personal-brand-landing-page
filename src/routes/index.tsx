import { createFileRoute } from "@tanstack/react-router";
import { NextPage, SiteShell } from "@/components/SiteShell";
import { Capabilities, FeaturedCaseStudy, GinnySection, HomeAbout, HomeHero } from "@/components/PortfolioSections";
import { languageSearch } from "@/lib/portfolio-copy";
import { pageHead } from "@/lib/site-pages";

export const Route = createFileRoute("/")({
  validateSearch: languageSearch,
  head: ({ match }) => pageHead("home", match.search.lang),
  component: Index,
});

function Index() {
  const { lang = "en" } = Route.useSearch();
  return (
    <SiteShell page="home">
      <HomeHero lang={lang} />
      <HomeAbout lang={lang} />
      <FeaturedCaseStudy lang={lang} />
      <Capabilities lang={lang} />
      <GinnySection lang={lang} />
      <NextPage to="resume" />
    </SiteShell>
  );
}
