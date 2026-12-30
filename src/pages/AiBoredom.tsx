import ProjectCard from '~/components/ProjectCard'
import { projects } from '~/data/projects'

export default function AiBoredom() {
  return (
    <>
      <h1 className="mt-4 text-2xl tablet:text-3xl font-bold tracking-tight">
        AI Boredom
      </h1>
      <p className="mt-1 text-text-muted">
        Simple projects I&apos;ve been building with AI.
      </p>
      <div className="grid grid-cols-1 tablet:grid-cols-2 gap-5 mt-6">
        {projects.map((project) => (
          <ProjectCard key={project.name} {...project} />
        ))}
      </div>
    </>
  )
}
