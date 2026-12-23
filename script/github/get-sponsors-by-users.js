const fs = require("node:fs"),
  output = `${process.argv[1]}.md`,
  users = process.argv.slice(2),
  filters = ["active", "inactive"],
  pages = Array.from({ length: 10 }, (_, index) => index + 1),
  sponsors = /** @type {Set<string>} */ (new Set()),
  { delay } = require("#utils/delay.js"),
  { sponsorPattern } = require("#utils/patterns.js");
Array.from(
  { length: users.length * filters.length * pages.length },
  (_, index) => {
    return () => {
      const user = users[Math.floor(index / (filters.length * pages.length))],
        filter = filters[Math.floor(index / pages.length) % filters.length],
        page = pages[index % pages.length];
      return fetch(
        `https://github.com/sponsors/${user}/sponsors_partial?filter=${filter}&page=${page}`,
      )
        .then((response) => Promise.all([response, response.text()]))
        .then(([response, text]) => {
          Array.from(text.matchAll(sponsorPattern), ([, sponsorHref]) => {
            sponsors.add(
              `- ![${user} ${filter}](https://github.com/${sponsorHref}.png)<br>(\`${sponsorHref}\`)`,
            );
          });
          console.log(response.url, "ok");
        });
    };
  },
)
  .reduce((a, b) => a.then(b).then(() => delay()), Promise.resolve())
  .then(() => {
    fs.writeFileSync(output, Array.from(sponsors).sort().join("\n"));
  });
