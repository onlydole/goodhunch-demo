import { readFileSync } from "node:fs";
import { join } from "node:path";

export function resolveStaticPath(root: string, urlPath: string): string {
  const decoded = decodeURIComponent(urlPath);
  return join(root, decoded);
}

export function readStaticFile(root: string, urlPath: string): Buffer {
  return readFileSync(resolveStaticPath(root, urlPath));
}
