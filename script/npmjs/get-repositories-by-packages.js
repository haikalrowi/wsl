const fs = require("node:fs"),
  worker_threads = require("node:worker_threads"),
  output = `${process.argv[1]}.md`,
  packages = process.argv.slice(2),
  repositories = /** @type {Set<string>} */ (new Set()),
  { delay } = require("#utils/delay.js"),
  {
    gitSuffixPattern,
    packagePattern,
    repositoryPattern,
    versionPattern,
  } = require("#utils/patterns.js");
Array.from(packages, (package2) => {
  return () => {
    return fetch(`https://unpkg.com/${package2}/package.json`)
      .then((response) => response.text())
      .then((text) => {
        const name = package2.replace(packagePattern, "$1");
        const version = text.match(versionPattern)?.[1];
        return fetch(`https://registry.npmjs.org/${name}/${version}`);
      })
      .then((response) => Promise.all([response, response.text()]))
      .then(([response, text]) => {
        const [, username, repository] = text.match(repositoryPattern) || [];
        if (username && repository) {
          const git = repository.replace(gitSuffixPattern, "");
          repositories.add(
            `- https://github.com/${username}/${git}##${username}#?${package2}`,
          );
          worker_threads.parentPort?.postMessage([username, git, package2]);
        }
        console.log(response.url, "ok");
      });
  };
})
  .reduce((a, b) => a.then(b).then(() => delay()), Promise.resolve())
  .then(() => {
    if (worker_threads.isMainThread) {
      fs.writeFileSync(output, Array.from(repositories).sort().join("\n"));
    }
  });
