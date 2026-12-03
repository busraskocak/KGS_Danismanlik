import { createFileRoute } from "@tanstack/react-router";
import { resolveDefaultLang, SEO_COPY, useLang, type Lang } from "@/lib/i18n";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { Services } from "@/components/site/Services";
import { WorkMap } from "@/components/site/WorkMap";
import { Projects } from "@/components/site/Projects";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { MissionVision } from "@/components/site/MissionVision";

export const Route = createFileRoute("/")({
  head: () => {
    const copy = SEO_COPY[resolveDefaultLang()];
    return {
      meta: [
        { title: copy.title },
        { name: "description", content: copy.description },
        { property: "og:title", content: copy.title },
        { property: "og:description", content: copy.description },
      ],
    };
  },
  component: Index,
});

function buildStructuredData(lang: Lang) {
  const copy = SEO_COPY[lang];
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: copy.title,
    description: copy.description,
    url: copy.url,
    logo: `${copy.url}logo.png`,
    email: "info@kgsdanismanlik.com.tr",
    telephone: "+905066451333",
    areaServed: "Turkey",
    serviceType:
      lang === "en"
        ? [
            "Hydrogeological Survey",
            "Groundwater Modeling",
            "Mine Hydrogeology",
            "Water Resources Protection Studies",
            "GIS Applications",
          ]
        : [
            "Hidrojeolojik Etüt",
            "Yeraltısuyu Modelleme",
            "Maden Hidrojeolojisi",
            "Su Kaynakları Koruma Alanı Çalışmaları",
            "CBS Uygulamaları",
          ],
    address: {
      "@type": "PostalAddress",
      streetAddress: "Konutkent Mahallesi, Dumlupınar Bulvarı No:381AK",
      addressLocality: "Çankaya/Ankara",
      addressCountry: "TR",
    },
    sameAs: ["https://www.linkedin.com/company/kgsconsulting/posts/?feedView=all"],
  };
}

function Index() {
  const { lang } = useLang();

  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildStructuredData(lang)) }}
      />
      <Header />
      <main>
        <Hero />
        <About />
        <MissionVision />
        <Services />
        <Projects />
        <WorkMap />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
