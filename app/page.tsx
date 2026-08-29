import ProjectBrowser from "@/components/ProjectBrowser";
import { projects } from "@/data/projects";

export default function Home() {
  return (
    <main className="flex mx-auto w-[70%] min-h-screen flex-col items-center overflow-x-hidden">
      <section className="flex h-[25vh] w-[90%] flex-col items-end justify-end">
        <h1 className="mr-8 text-7xl font-bold">
          PROJECTS
        </h1>

        <div className="h-px w-full bg-gray-400" />
      </section>

      <ProjectBrowser projects={projects} />
    </main>
  );
}