// Starts the local portable MySQL (installed in %LOCALAPPDATA%\munasad-mysql) if it isn't running yet.
// Usage: npm run db:start
import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import net from "node:net";
import path from "node:path";

const base = path.join(process.env.LOCALAPPDATA ?? "", "munasad-mysql");
const mysqld = path.join(base, "server", "bin", "mysqld.exe");
const ini = path.join(base, "my.ini");

const isListening = () =>
  new Promise((resolve) => {
    const s = net.connect(3306, "127.0.0.1");
    s.once("connect", () => (s.destroy(), resolve(true)));
    s.once("error", () => resolve(false));
  });

if (await isListening()) {
  console.log("MySQL is already running on port 3306.");
  process.exit(0);
}
if (!existsSync(mysqld)) {
  console.error(
    `MySQL not found at ${mysqld}. Install it or point DATABASE_URL at another server.`,
  );
  process.exit(1);
}

spawn(mysqld, [`--defaults-file=${ini}`], {
  detached: true,
  stdio: "ignore",
  windowsHide: true,
}).unref();

for (let i = 0; i < 30; i++) {
  await new Promise((r) => setTimeout(r, 1000));
  if (await isListening()) {
    console.log("MySQL started on port 3306.");
    process.exit(0);
  }
}
console.error(`MySQL did not start within 30s. Check the error log in ${path.join(base, "data")}.`);
process.exit(1);
