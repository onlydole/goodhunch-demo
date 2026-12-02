import { readStaticFile } from "./static.ts";

export function handleRequest(req: { url: string }, staticRoot: string): { status: number; body: Buffer } {
  const pathname = new URL(req.url, "http://localhost").pathname;
  return { status: 200, body: readStaticFile(staticRoot, pathname) };
}
