export type Project = {
  name: string
  description: string
  /** Path under `public/`, 1200x750 */
  screenshot: string
  liveUrl: string
  /** Only set when the repository is public */
  repoUrl?: string
}
