import Section from "../section";
import MyImage from "../my-image";

export function AboutMe({ id }: { id?: string }) {
  return (
    <Section id={id}>
      <div className="flex flex-col items-center gap-4 mb-4">
        <MyImage />
        <div className="text-center">
          <h1 className="text-2xl font-bold font-mono">Yitbarek.K</h1>
          <p>💻 Junior Full-stack Developer · Technology & Education Creator</p>
        </div>
      </div>

      <p className="mb-4">
        Hi, I&apos;m Yitbarek. I build full-stack web applications, working
        across the interface, backend, databases, and APIs. I enjoy taking a
        practical idea and turning it into something people can use.
      </p>

      <p className="mb-4">
        I use <span className="font-mono">Python</span> for small automation
        tools, including bots and web scrapers that handle repetitive tasks or
        gather publicly available information. I also work with{" "}
        <span className="font-mono">C++</span>,{" "}
        <span className="font-mono">Java</span>, and{" "}
        <span className="font-mono">MySQL</span>, and keep building my skills
        through hands-on projects.
      </p>

      <p className="mb-8">
        Alongside building software, I create programming and technology
        content about AI, digital skills, and learning. I&apos;m open to
        development projects and collaboration, and I enjoy making useful
        ideas easier to understand and put into practice.
      </p>

      <div className="grid grid-cols-3 text-center font-mono">
        <div className="min-w-0 border-r border-t p-2 sm:p-4">
          <p className="text-xl font-bold sm:text-4xl">Python</p>
          <p className="text-sm text-foreground/50">Programming</p>
        </div>
        <div className="min-w-0 border-t p-2 sm:p-4">
          <p className="text-xl font-bold sm:text-4xl">SQL</p>
          <p className="text-sm text-foreground/50">Databases</p>
        </div>
        <div className="min-w-0 border-l border-t p-2 sm:p-4">
          <p className="text-xl font-bold sm:text-4xl">Web</p>
          <p className="text-sm text-foreground/50">Development</p>
        </div>
      </div>
    </Section>
  );
}
