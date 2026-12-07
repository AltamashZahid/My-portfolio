const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Prefix a /public path with the basePath (needed for project-repo deployments). */
export function asset(path: string): string {
  if (!path || /^(https?:|mailto:|#)/.test(path)) return path;
  return `${base}${path}`;
}
