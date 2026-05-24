/* import CTA from "@/components/sections/cta";
import Hero from "@/components/sections/hero";
import Portfolio from "@/components/sections/portfolio";
import Process from "@/components/sections/process";
import Services from "@/components/sections/services";
import Stats from "@/components/sections/stats";
import Testimonials from "@/components/sections/testimonials";
import WhyChooseUs from "@/components/sections/why-choose-us";
import {
  getProjects,
} from "@/services/get-projects";

import {
  getStatistics,
} from "@/services/get-statistics";

import {
  mapProject,
} from "@/mappers/project-mapper";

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
export async function generateStaticParams() {
  const projectsData =
    await getProjects();

  const projects =
    projectsData.map(mapProject);

  return projects.map(
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (project: any) => ({
      slug: project.slug,
    })
  );
} */
export default function HomePage() {
  return (
    <main>
      <h1>
        IZICASA WORKS
      </h1>
    </main>
  );
}