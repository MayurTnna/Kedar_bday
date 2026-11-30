const ENV_BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

/**
 * Resolves asset paths (/images/..., /audio/...) for both local root hosting
 * and GitHub Pages subpath hosting (e.g. https://user.github.io/Kedar_bday/).
 */
export function withBasePath(assetPath: string): string {
  if (assetPath.startsWith("http") || assetPath.startsWith("data:")) {
    return assetPath;
  }

  const normalized = assetPath.startsWith("/") ? assetPath : `/${assetPath}`;

  if (ENV_BASE_PATH) {
    if (normalized.startsWith(ENV_BASE_PATH + "/")) return normalized;
    return `${ENV_BASE_PATH}${normalized}`;
  }

  // Runtime fallback when hosted on *.github.io/<repo-name>/ without build-time env var
  if (
    typeof window !== "undefined" &&
    window.location.hostname.endsWith("github.io")
  ) {
    const firstSeg = window.location.pathname.split("/").filter(Boolean)[0];
    if (firstSeg && !normalized.startsWith(`/${firstSeg}/`)) {
      return `/${firstSeg}${normalized}`;
    }
  }

  return normalized;
}
