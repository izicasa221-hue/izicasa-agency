import CTA from "@/components/sections/cta";
import Hero from "@/components/sections/hero";
import Portfolio from "@/components/sections/portfolio";
import Process from "@/components/sections/process";
import Services from "@/components/sections/services";
import Stats from "@/components/sections/stats";
import Testimonials from "@/components/sections/testimonials";
import Trainings from "@/components/sections/trainings/trainings";
import WhyChooseUs from "@/components/sections/why-choose-us";

import {
  getStatistics,
} from "@/services/get-statistics";

import {
  mapStatistic,
} from "@/mappers/statistic-mapper";

import type {
  Statistic,
} from "@/types/statistic";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  let statistics: Statistic[] = [];

  try {
    const statisticsData =
      await getStatistics();

    statistics =
      statisticsData.map(
        mapStatistic
      );
  } catch (error) {
    console.error(
      "Failed to fetch statistics:",
      error
    );
  }

  return (
    <>
      <Hero statistics={statistics} />
      <Services />
      <WhyChooseUs />
      <Portfolio />
      <Trainings />
      <Process />
      <Stats statistics={statistics} />
      <Testimonials />
      <CTA />
    </>
  );
}