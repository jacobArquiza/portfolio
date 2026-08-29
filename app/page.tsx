import ProjectBrowser from "@/components/ProjectBrowser";
import { projects } from "@/data/projects";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center overflow-x-hidden">
      {/* STICKY HEADER */}
      <header
        className="
          sticky
          top-0
          z-20
          h-[25vh]
          w-full
          overflow-hidden
          bg-base-100
        "
      >
        {/* ANIMATED RIPPLE */}
        <div
          className="
            project-ripple
            pointer-events-none
            absolute
            inset-0
            opacity-50
          "
        />

        {/* HEADER CONTENT */}
        <div
        className="
            relative
            z-10
            mx-auto
            flex
            h-full
            flex-col
            items-end
            justify-end

            w-[94%]
            md:w-[88%]
            lg:w-[74%]
            xl:w-[66%]
            2xl:w-[60%]
        "
        >
          <h1 className="mr-8 text-7xl font-bold">
            PROJECTS
          </h1>

          <div className="h-0.5 w-full bg-gray-400" />
        </div>
      </header>

      <ProjectBrowser projects={projects} />
    </main>
  );
}