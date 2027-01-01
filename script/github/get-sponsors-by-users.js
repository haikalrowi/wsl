const fs = require("node:fs"),
  worker_threads = require("node:worker_threads"),
  output = `${process.argv[1]}.md`,
  usernames = process.argv.slice(2),
  filters = ["active", "inactive"],
  sponsors = /** @type {Set<string>} */ (new Set()),
  { delay } = require("#utils/delay.js"),
  { paginationPattern, sponsorPattern } = require("#utils/patterns.js");
Array.from({ length: usernames.length * filters.length }, (_, index) => {
  const username = usernames[Math.floor(index / filters.length)],
    filter = filters[index % filters.length];
  /** @returns {Promise<void>} */
  return function getSponsors(/** @type {string | void} */ page = "1") {
    return fetch(
      `https://github.com/sponsors/${username}/sponsors_partial?filter=${filter}&page=${page}`,
      { redirect: "manual" },
    )
      .then((response) => Promise.all([response, response.text()]))
      .then(([response, text]) => {
        Array.from(text.matchAll(sponsorPattern), ([, sponsor]) => {
          sponsors.add(
            `- https://github.com/${sponsor}#?${username}??${filter}`,
          );
          worker_threads.parentPort?.postMessage([username, sponsor, filter]);
        });
        console.log(response.url, "ok");
        const nextPage = text.match(paginationPattern)?.[1];
        if (nextPage) {
          return delay().then(() => getSponsors(nextPage));
        }
      });
  };
})
  .reduce((a, b) => a.then(b).then(() => delay()), Promise.resolve())
  .then(() => {
    if (worker_threads.isMainThread) {
      fs.writeFileSync(output, Array.from(sponsors).sort().join("\n"));
    }
  });
