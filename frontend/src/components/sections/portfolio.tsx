import {
  mapProject,
} from "@/mappers/project-mapper";

import {
  getProjects,
} from "@/services/get-projects";

import PortfolioClient from "./portfolio-client";

export default async function Portfolio() {
  const projectsData =
    await getProjects();

  const projects =
  projectsData
    .map(mapProject)
    .slice(0, 3);

  return (
    <PortfolioClient
      projects={projects}
    />
  );
}