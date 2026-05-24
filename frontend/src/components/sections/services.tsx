import {
  mapService,
} from "@/mappers/service-mapper";

import {
  getServices,
} from "@/services/get-services";

import ServicesClient from "./services-client";

export default async function Services() {
  const servicesData =
    await getServices();

  const services =
  servicesData
    .map(mapService)
    .slice(0, 3);

  return (
    <ServicesClient
      services={services}
    />
  );
}