import { Project } from '~/types'

export default function ProjectCard({
  name,
  description,
  screenshot,
  liveUrl,
  repoUrl,
}: Project) {
  return (
    <article className="flex flex-col rounded-md overflow-hidden border border-border bg-surface">
      <img
        src={screenshot}
        alt={`Screenshot of ${name}`}
        width={1200}
        height={750}
        className="w-full h-auto border-b border-border"
      />
      <div className="flex flex-col flex-1 p-4">
        <h2 className="text-lg font-bold leading-snug text-text">{name}</h2>
        <p className="mt-1 text-[0.95rem] text-text-muted">{description}</p>
        <div className="flex gap-4 mt-auto pt-3 text-[0.95rem] font-medium">
          <a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${name}`}
          >
            Open
          </a>
          {repoUrl ? (
            <a
              href={repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${name} on GitHub`}
            >
              GitHub
            </a>
          ) : null}
        </div>
      </div>
    </article>
  )
}
