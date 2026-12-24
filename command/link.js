const fs = require("node:fs"),
  path = require("node:path"),
  os = require("node:os");
const packageJson = require("./package.json");

const extensionsDir = path.join(os.homedir(), process.argv[2], "extensions");
const target = path.join(
  extensionsDir,
  `${packageJson.publisher}.${packageJson.name}-${packageJson.version}`,
);

fs.mkdirSync(extensionsDir, { recursive: true });
fs.rmSync(target, { recursive: true, force: true });
fs.symlinkSync(__dirname, target, "junction");
