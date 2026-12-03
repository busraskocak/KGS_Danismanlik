import { Droplets, Pickaxe, Waves, ChartNoAxesCombined, Mountain, FileText, type LucideIcon } from "lucide-react";
import cesmeImg from "@/assets/cesme.jpeg";
import arastirmaImg from "@/assets/arastirma.jpeg";
import madensahasiImg from "@/assets/madensahasi.jpeg";
import sukaynakImg from "@/assets/sukaynak.jpeg";
import haritaImg from "@/assets/harita.jpeg";
import barajImg from "@/assets/baraj.jpeg";

export type ServiceDef = {
  slug: string;
  icon: LucideIcon;
  image: string;
  titleKey: string;
  descKey: string;
  contentKey: string;
  featureKeys: string[];
};

export const SERVICES: ServiceDef[] = [
  {
    slug: "hidrojeolojik-etut",
    icon: Mountain,
    image: cesmeImg,
    titleKey: "services.s1.title",
    descKey: "services.s1.desc",
    contentKey: "services.s1.content",
    featureKeys: ["services.s1.f1", "services.s1.f2", "services.s1.f3", "services.s1.f4", "services.s1.f5", "services.s1.f6", "services.s1.f7", "services.s1.f8", "services.s1.f9"],
  },
  {
    slug: "yeraltusuyu-modelleme",
    icon: Waves,
    image: arastirmaImg,
    titleKey: "services.s2.title",
    descKey: "services.s2.desc",
    contentKey: "services.s2.content",
    featureKeys: ["services.s2.f1", "services.s2.f2", "services.s2.f3", "services.s2.f4", "services.s2.f5"],
  },
  {
    slug: "maden-hidrojeolojisi",
    icon: Pickaxe,
    image: madensahasiImg,
    titleKey: "services.s3.title",
    descKey: "services.s3.desc",
    contentKey: "services.s3.content",
    featureKeys: ["services.s3.f1", "services.s3.f2", "services.s3.f3", "services.s3.f4", "services.s3.f5", "services.s3.f6", "services.s3.f7"],
  },
  {
    slug: "su-kaynaklari-koruma",
    icon: Droplets,
    image: sukaynakImg,
    titleKey: "services.s4.title",
    descKey: "services.s4.desc",
    contentKey: "services.s4.content",
    featureKeys: ["services.s4.f1", "services.s4.f2", "services.s4.f3", "services.s4.f4", "services.s4.f5"],
  },
  {
    slug: "cbs-veri-yonetimi",
    icon: ChartNoAxesCombined,
    image: haritaImg,
    titleKey: "services.s5.title",
    descKey: "services.s5.desc",
    contentKey: "services.s5.content",
    featureKeys: ["services.s5.f1", "services.s5.f2", "services.s5.f3", "services.s5.f4", "services.s5.f5"],
  },
  {
    slug: "saha-uygulamalari",
    icon: FileText,
    image: barajImg,
    titleKey: "services.s6.title",
    descKey: "services.s6.desc",
    contentKey: "services.s6.content",
    featureKeys: ["services.s6.f1", "services.s6.f2", "services.s6.f3", "services.s6.f4", "services.s6.f5", "services.s6.f6", "services.s6.f7"],
  },
];
