import { spawn } from "node:child_process";
import dotenv from "dotenv";

process.env.NODE_ENV ||= "production";

dotenv.config({ path: ".env.local" });
dotenv.config({ path: ".env" });

const children = [
  spawn(process.execPath, ["node_modules/tsx/dist/cli.mjs", "src/server/express.ts"], { stdio: "inherit", env: process.env }),
  spawn(process.execPath, ["node_modules/next/dist/bin/next", "start"], { stdio: "inherit", env: process.env }),
];
let stopping = false;
function stop(signal = "SIGTERM") {
  if (stopping) return;
  stopping = true;
  for (const child of children) if (!child.killed) child.kill(signal);
}
for (const signal of ["SIGINT", "SIGTERM"]) process.on(signal, () => stop(signal));
for (const [index, child] of children.entries()) {
  const name = ["Express API", "Next.js"][index];
  child.on("error", (error) => { console.error(`Could not start ${name}:`, error.message); stop(); process.exitCode = 1; });
  child.on("exit", (code, signal) => {
    if (stopping) return;
    console.error(`${name} stopped unexpectedly (${signal || "exit " + code}); stopping the stack.`);
    process.exitCode = code || 1;
    stop();
  });
}
