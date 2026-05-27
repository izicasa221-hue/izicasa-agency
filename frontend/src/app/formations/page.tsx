import type { Metadata } from "next";

import { getTrainings } from "@/services/get-trainings";
import { mapTraining } from "@/mappers/training-mapper";

import TrainingsClient from "@/components/sections/trainings/trainings-client";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Formations digitales | Izicasa",
  description:
    "Découvrez nos formations pratiques pour maîtriser les technologies modernes : développement web, applications mobiles, UI/UX design et bien plus. Adaptées à tous les niveaux.",
  openGraph: {
    title: "Formations digitales | Izicasa",
    description:
      "Découvrez nos formations pratiques pour maîtriser les technologies modernes : développement web, applications mobiles, UI/UX design et bien plus.",
  },
};

export default async function FormationsPage() {
  let trainings: ReturnType<typeof mapTraining>[] = [];

  try {
    const rawTrainings = await getTrainings();
    trainings = rawTrainings.map(mapTraining);
  } catch (error) {
    console.error("Failed to fetch trainings:", error);
  }

  return <TrainingsClient trainings={trainings} />;
}