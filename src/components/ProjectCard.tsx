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
        <div className="flex items-center gap-4 mt-auto pt-3 text-[0.95rem] font-medium">
          <a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${name}`}
            title={`Open ${name}`}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-5 h-5"
            >
              <path d="M15 3h6v6" />
              <path d="M10 14 21 3" />
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
            </svg>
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
