/** Turn repo-relative content path (e.g. `content/slides/x.png`) into a public URL path. */
export function repoPathToPublicUrl(repoPath: string): string {
  return `/${repoPath.replace(/^\/+/, '')}`.replace(/\/+/g, '/');
}
