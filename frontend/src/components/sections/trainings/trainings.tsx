import { getTrainings } from "@/services/get-trainings";
import { mapTraining } from "@/mappers/training-mapper";

import TrainingsClient from "./trainings-client";

export default async function Trainings() {
  const rawTrainings = await getTrainings();
  const trainings = rawTrainings.map(mapTraining);

  return <TrainingsClient trainings={trainings} />;
}