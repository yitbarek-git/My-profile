import Card from "../card";
import Deck from "../deck";
import Section from "../section";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Button from "../button";
import { PROJECTS } from "@/data/projects";
import { publicAsset } from "@/data/site";

export default function ProjectsSection({ id }: { id?: string }) {
  return (
    <Section id={id} sectionNumber={2} sectionTitle="🚀 Projects">
      <Deck>
        {PROJECTS.map((project) => (
          <Card
            key={project.name}
            src={publicAsset(project.image)}
            alt={project.imageAlt}
          >
            <h3 className="font-mono font-bold text-base sm:text-2xl">
              {project.name}
            </h3>
            <hr className="my-2" />
            <p className="text-sm sm:text-base">{project.description}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Link
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center font-mono text-sm text-primary"
              >
                View on GitHub
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Card>
        ))}
      </Deck>

      <div className="text-center mb-4">
        <Link href="/projects">
          <Button size="lg" className="cursor-pointer">
            More Projects
          </Button>
        </Link>
      </div>
    </Section>
  );
}
