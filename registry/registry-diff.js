const childProcess = require("node:child_process"),
  registry = require("./registry.json"),
  target = process.argv[2];
registry.items
  .map((item) => item.files || [])
  .flat()
  .forEach((file) => {
    childProcess.spawnSync(
      "git",
      [
        "--no-pager",
        "diff",
        "--no-index",
        "--word-diff-regex=.",
        file.path,
        file.target.replace("~", target),
      ],
      { cwd: __dirname, stdio: "inherit" },
    );
  });
