export function parseCli(argv: string[]) {
  const opts = { output: "public", port: 3000 };
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === "--output") opts.output = argv[++i] ?? "public";
    if (argv[i] === "--port") opts.port = Number(argv[++i] ?? 3000);
  }
  return opts;
}
