// Preserve upstream 07abed9 path normalization and exact segment semantics.
export function pathMatches(currentPath, href) {
  if (!currentPath || !href) return false;
  const normalized = currentPath !== "/" ? currentPath.replace(/\/+$/, "") : currentPath;
  return normalized === href || (href !== "/" && normalized.startsWith(href + "/"));
}
