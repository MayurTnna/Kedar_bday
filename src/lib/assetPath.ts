const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

/**
 * Prepends NEXT_PUBLIC_BASE_PATH for raw <img> and Audio() URLs when hosted
 * under a GitHub Pages subpath (e.g. https://user.github.io/repo-name/).
 */
export function withBasePath(assetPath: string): string {
  if (
    !BASE_PATH ||
    assetPath.startsWith("http") ||
    assetPath.startsWith(BASE_PATH + "/")
  ) {
    return assetPath;
  }
  return `${BASE_PATH}${assetPath.startsWith("/") ? assetPath : `/${assetPath}`}`;
}
