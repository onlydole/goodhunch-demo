import { parseArgs } from "node:util";

export const USAGE = "kubedeck build [--output <dir>] [--port <number>]";

export function parseCli(argv: string[]) {
  const { values } = parseArgs({
    args: argv,
    options: {
      output: { type: "string", default: "public" },
      port: { type: "string", default: "3000" },
    },
  });
  return {
    outDir: values.output ?? "public",
    port: Number(values.port ?? "3000"),
  };
}
