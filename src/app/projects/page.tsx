
import FeaturedProjectItem from "@/components/featured-project-item";
import Items from "@/components/items";
import Section from "@/components/section";
import { PROJECTS } from "@/data/projects";
import { publicAsset } from "@/data/site";

export default function ProjectsPage() {
  return (
    <main className="pb-16">
      <Section>
        <h1 className="mb-4 font-mono text-4xl font-medium">
          🚀 Projects
        </h1>

        <p className="mb-4">
          A selection of personal projects in web development and software,
          including a marketplace, a learning platform, and a C++ restaurant
          system.
        </p>

        <FeaturedProjectItem
          name={PROJECTS[0].name}
          description={PROJECTS[0].description}
          src={publicAsset(PROJECTS[0].image)}
          alt={PROJECTS[0].imageAlt}
          repositoryUrl={PROJECTS[0].href}
        />

        <Items
          className="mt-4 gap-4"
          items={PROJECTS.slice(1)
            .map((project) => ({
              ...project,
              id: project.name,
              target: "_blank" as const,
              onClick: undefined,
            }))}
        />
      </Section>

    </main>
  );
}
