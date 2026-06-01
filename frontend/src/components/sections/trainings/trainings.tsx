import { getTrainings } from "@/services/get-trainings";
import { mapTraining } from "@/mappers/training-mapper";

import TrainingsHomeClient from "./trainings-home-client";

export default async function Trainings() {
  const rawTrainings = await getTrainings();
  const trainings = rawTrainings.map(mapTraining).slice(0, 3);

  return <TrainingsHomeClient trainings={trainings} />;
}
