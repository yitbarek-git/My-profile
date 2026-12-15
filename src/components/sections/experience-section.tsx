
import Section from "@/components/section";
import Pill from "@/components/pill";
import { EXPERIENCE, TECH_STACK } from "@/data/experience";

export default function ExperienceSection({ id }: { id?: string }) {
  return (
    <Section id={id} sectionNumber={3} sectionTitle="💼 Experience">
      <div>
        <div className="relative ml-2 mt-2">
          <div className="absolute left-1.75 top-0 bottom-0 w-0.5 bg-primary/30" />

          {EXPERIENCE.map((job, i) => (
            <div
              key={`${job.company}-${i}`}
              className="relative pl-8 pb-10 last:pb-0"
            >
              <div className="absolute left-0 top-1.5 w-4 h-4 rounded-full border-2 border-primary bg-background" />

      <div className="text-primary mb-1">{job.date}</div>

              <h3 className="font-bold">
                {job.role}
                {job.company && (
                  <span className="text-foreground/50 font-normal">
                    {" "}
                    @ {job.company}
                  </span>
                )}
              </h3>

              <ul className="text-sm mt-2 space-y-1 ml-4">
                {job.description.map((desc, i) => (
                  <li key={`${desc}-${i}`} className="list-disc">
                    {desc}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-8 border border-primary/20 p-4">
          <p className="text-md text-foreground mb-4">🛠️ Tech stack</p>
          <div className="space-y-4">
            {TECH_STACK.map(({ category, items }) => (
              <div key={category}>
                <p className="text-xs text-foreground mb-2">{category}</p>
                <div className="flex flex-wrap gap-1.5">
                  {items.map((t) => (
                    <Pill key={`${category}-${t}`} name={t} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
