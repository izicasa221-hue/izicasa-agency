import type { Metadata } from "next";

import { getPackages } from "@/services/get-packages";
import { mapPackage } from "@/mappers/package-mapper";

import PackagesClient from "./packages-client";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Packs digitaux | Izicasa",
  description:
    "Découvrez nos packs digitaux premium : site web, branding, marketing digital et bien plus. Des solutions clés en main pour booster votre présence en ligne.",
  openGraph: {
    title: "Packs digitaux | Izicasa",
    description:
      "Découvrez nos packs digitaux premium : site web, branding, marketing digital et bien plus. Des solutions clés en main pour booster votre présence en ligne.",
  },
};

export default async function PackagesPage() {
  let packages: ReturnType<typeof mapPackage>[] = [];

  try {
    const rawPackages = await getPackages();
    packages = rawPackages.map(mapPackage);
  } catch (error) {
    console.error("Failed to fetch packages:", error);
  }

  return <PackagesClient packages={packages} />;
}