const fs = require("node:fs"),
  worker_threads = require("node:worker_threads"),
  output = `${process.argv[1]}.md`,
  users = process.argv.slice(2),
  labels = /** @type {Set<string>} */ (new Set()),
  { delay } = require("#utils/delay.js"),
  { labelPattern } = require("#utils/patterns.js");
Array.from(users, (user) => {
  return () => {
    return fetch(`https://github.com/${user}`)
      .then((response) => Promise.all([response, response.text()]))
      .then(([response, text]) => {
        const labels2 = Array.from(
          text.matchAll(labelPattern),
          ([, label]) => label,
        );
        labels.add(`- https://github.com/${user}#?${1}`);
        worker_threads.parentPort?.postMessage([labels2]);
        console.log(response.url, "ok");
      });
  };
})
  .reduce((a, b) => a.then(b).then(() => delay()), Promise.resolve())
  .then(() => {
    if (worker_threads.isMainThread) {
      fs.writeFileSync(output, Array.from(labels).sort().join("\n"));
    }
  });
