const fs = require("node:fs"),
  output = `${process.argv[1]}.md`,
  users = process.argv.slice(2),
  filters = ["active", "inactive"],
  sponsors = /** @type {Set<string>} */ (new Set()),
  { delay } = require("#utils/delay.js"),
  { paginationPattern, sponsorPattern } = require("#utils/patterns.js");
Array.from({ length: users.length * filters.length }, (_, index) => {
  const user = users[Math.floor(index / filters.length)],
    filter = filters[index % filters.length];
  /** @returns {Promise<void>} */
  return function getSponsors(/** @type {string | void} */ page = "1") {
    return fetch(
      `https://github.com/sponsors/${user}/sponsors_partial?filter=${filter}&page=${page}`,
    )
      .then((response) => Promise.all([response, response.text()]))
      .then(([response, text]) => {
        const nextPage = text.match(paginationPattern)?.[1];
        Array.from(text.matchAll(sponsorPattern), ([, sponsor]) => {
          sponsors.add(`- https://github.com/${sponsor}#?${user}??${filter}`);
        });
        console.log(response.url, "ok");
        if (nextPage) {
          return delay().then(() => getSponsors(nextPage));
        }
      });
  };
})
  .reduce((a, b) => a.then(b).then(() => delay()), Promise.resolve())
  .then(() => {
    fs.writeFileSync(output, Array.from(sponsors).sort().join("\n"));
  });
