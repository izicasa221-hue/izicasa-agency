import CTA from "@/components/sections/cta";
import Hero from "@/components/sections/hero";
import Portfolio from "@/components/sections/portfolio";
import Process from "@/components/sections/process";
import Services from "@/components/sections/services";
import Stats from "@/components/sections/stats";
import Testimonials from "@/components/sections/testimonials";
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

export default async function HomePage() {
  const statisticsData =
    await getStatistics();

  const statistics: Statistic[] =
    statisticsData.map(
      mapStatistic
    );

  return (
    <>
      <Hero statistics={statistics} />
      <Services />
      <WhyChooseUs />
      <Portfolio />
      <Process />
      <Stats statistics={statistics} />
      <Testimonials />
      <CTA />
    </>
  );
}
