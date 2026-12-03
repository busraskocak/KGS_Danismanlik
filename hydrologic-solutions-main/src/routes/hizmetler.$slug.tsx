import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useLang, resolveDefaultLang, SEO_COPY, dict, type Lang } from "@/lib/i18n";
import { SERVICES } from "@/lib/services-data";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/hizmetler/$slug")({
  // loader yalnızca slug'ı doğrular; servis objesini (içindeki ikon bileşeni
  // serileştirilemediği için) client'a loader-data olarak taşımıyoruz —
  // component içinde SERVICES'ten tekrar buluyoruz.
  loader: ({ params }) => {
    const exists = SERVICES.some((s) => s.slug === params.slug);
    if (!exists) throw notFound();
  },
  head: ({ params }) => {
    const service = SERVICES.find((s) => s.slug === params.slug);
    if (!service) return {};
    const lang = resolveDefaultLang();
    const siteCopy = SEO_COPY[lang];
    const title = service.titleKey ? dictValue(service.titleKey, lang) : siteCopy.title;
    const description = dictValue(service.descKey, lang);
    const pageTitle = `${title} | ${siteCopy.title}`;
    const url = `${siteCopy.url}hizmetler/${service.slug}`;

    return {
      meta: [
        { title: pageTitle },
        { name: "description", content: description },
        { property: "og:title", content: pageTitle },
        { property: "og:description", content: description },
        { property: "og:url", content: url },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: ServiceDetail,
  notFoundComponent: ServiceNotFound,
});

// head() çalışırken henüz React context'i (useLang) hazır olmadığı için
// sözlükten doğrudan okuma yapan küçük bir yardımcı.
function dictValue(key: string, lang: Lang) {
  return dict[key]?.[lang] ?? key;
}

function ServiceNotFound() {
  const { t } = useLang();
  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <Header />
      <main className="mx-auto flex min-h-screen max-w-3xl flex-col items-center justify-center px-5 text-center">
        <h1 className="font-display text-4xl">404</h1>
        <p className="mt-4 text-muted-foreground">
          {t("services.detail.back")}
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
        >
          {t("services.detail.back")}
        </Link>
      </main>
      <Footer />
    </div>
  );
}

function ServiceDetail() {
  const { slug } = Route.useParams();
  const service = SERVICES.find((s) => s.slug === slug)!;
  const { t } = useLang();

  const title = t(service.titleKey);
  const desc = t(service.descKey);
  const content = t(service.contentKey);
  const features = service.featureKeys.map((key) => t(key));
  const otherServices = SERVICES.filter((s) => s.slug !== service.slug);

  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <section className="relative border-b border-border pt-32 md:pt-40">
          <div className="relative aspect-[16/7] w-full overflow-hidden">
            <img
              src={service.image}
              alt={title}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
          </div>

          <div className="mx-auto max-w-5xl px-5 pb-12 md:px-8">
            <Link
              to="/"
              hash="services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-aqua transition-colors hover:text-aqua/80"
            >
              ← {t("services.detail.back")}
            </Link>

            <div className="mt-6 flex items-center gap-4">
              <service.icon className="h-8 w-8 text-aqua" />
              <h1 className="font-display text-3xl md:text-5xl">{title}</h1>
            </div>

            <p className="mt-6 max-w-3xl text-lg text-muted-foreground">{desc}</p>
          </div>
        </section>

        <section className="mx-auto grid max-w-5xl gap-12 px-5 py-16 md:grid-cols-[1.4fr_1fr] md:px-8 md:py-24">
          <div>
            <p className="whitespace-pre-line text-base leading-relaxed text-muted-foreground md:text-lg">
              {content}
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl uppercase tracking-wide text-foreground">
              {t("services.detail.scope")}
            </h2>
            <ul className="mt-6 space-y-3">
              {features.map((feature, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground md:text-base">
                  <span className="mt-0.5 text-aqua">✓</span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="border-t border-border bg-surface py-16 md:py-24">
          <div className="mx-auto max-w-5xl px-5 text-center md:px-8">
            <h2 className="font-display text-2xl md:text-4xl">{t("services.detail.ctaTitle")}</h2>
            <p className="mt-4 text-muted-foreground">{t("services.detail.ctaDesc")}</p>
            <Link
              to="/"
              hash="contact"
              className="mt-8 inline-flex items-center justify-center rounded-full bg-primary px-8 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              {t("services.detail.ctaButton")}
            </Link>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
          <h2 className="font-display text-xl uppercase tracking-wide text-foreground">
            {t("services.detail.otherTitle")}
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {otherServices.map((s) => (
              <Link
                key={s.slug}
                to="/hizmetler/$slug"
                params={{ slug: s.slug }}
                className="group flex flex-col gap-3 rounded-2xl border border-border bg-background p-6 transition-colors hover:bg-card"
              >
                <s.icon className="h-5 w-5 text-aqua transition-transform group-hover:scale-110" />
                <h3 className="font-display text-lg">{t(s.titleKey)}</h3>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
