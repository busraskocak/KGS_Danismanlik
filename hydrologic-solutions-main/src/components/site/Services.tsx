import { Download } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useLang } from "@/lib/i18n"; // 🎯 Dil sistemi bağlandı
import { SERVICES } from "@/lib/services-data";
import katalogPdf from "@/assets/katalog.pdf";

export function Services() {
  const { t } = useLang(); // 🎯 t fonksiyonu çağrıldı

  return (
    <section id="services" className="relative border-t border-border bg-surface py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-5 md:px-8">

        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-aqua">
              {t("services.badge")} {/* 🎯 Çevrildi */}
            </p>
            <h2 className="mt-2 font-display text-4xl md:text-6xl">
              {t("services.title")} {/* 🎯 Çevrildi */}
            </h2>
          </div>
        </div>

        <div className="mt-16 grid gap-px rounded-2xl border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => {
            const title = t(s.titleKey);
            const desc = t(s.descKey);

            return (
              <Link
                key={s.slug}
                to="/hizmetler/$slug"
                params={{ slug: s.slug }}
                className="group relative flex flex-col gap-6 bg-background p-8 transition-colors hover:bg-card md:p-10"
              >
                <div className="-mx-8 -mt-8 aspect-video overflow-hidden md:-mx-10 md:-mt-10">
                  <img
                    src={s.image}
                    alt={title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    onError={(e) => {
                      e.currentTarget.closest("div")!.style.display = "none";
                    }}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <span className="font-display text-xs text-muted-foreground">
                    /0{i + 1}
                  </span>
                  <s.icon className="h-5 w-5 text-aqua transition-transform group-hover:scale-110" />
                </div>

                <h3 className="font-display text-2xl md:text-3xl">{title}</h3>

                <p className="text-base text-muted-foreground">{desc}</p>

                <div className="mt-auto h-px w-0 bg-aqua transition-all duration-500 group-hover:w-full" />
              </Link>
            );
          })}
        </div>

        <div className="mt-12 flex justify-center">
          <a
            href={katalogPdf}
            download
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-aqua/40 bg-aqua/10 px-6 py-3 text-sm font-semibold text-aqua transition-colors hover:bg-aqua/20"
          >
            <Download className="h-4 w-4" />
            {t("services.catalogButton")}
          </a>
        </div>
      </div>
    </section>
  );
}
