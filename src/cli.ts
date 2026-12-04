import { parseArgs } from "node:util";

export const USAGE = "kubedeck build [--out-dir <dir>] [--port <number>] [--verbose]";

export function parseCli(argv: string[]) {
  const { values } = parseArgs({
    args: argv,
    options: {
      "out-dir": { type: "string", default: "public" },
      port: { type: "string", default: "3000" },
      verbose: { type: "boolean", default: false },
    },
  });
  return {
    outDir: values["out-dir"] ?? "public",
    port: Number(values.port ?? "3000"),
    verbose: values.verbose ?? false,
  };
}
