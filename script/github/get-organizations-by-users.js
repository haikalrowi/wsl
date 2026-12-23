const fs = require("node:fs"),
  output = `${process.argv[1]}.md`,
  users = process.argv.slice(2),
  organizations = /** @type {Set<string>} */ (new Set()),
  { delay } = require("#utils/delay.js"),
  { organizationPattern } = require("#utils/patterns.js");
Array.from(users, (user) => {
  return () => {
    return fetch(`https://github.com/${user}`)
      .then((response) => Promise.all([response, response.text()]))
      .then(([response, text]) => {
        Array.from(text.matchAll(organizationPattern), ([, organization]) => {
          organizations.add(
            `- ![${user}](https://github.com/${organization}.png)<br>(\`${organization}\`)`,
          );
        });
        console.log(response.url, "ok");
      });
  };
})
  .reduce((a, b) => a.then(b).then(() => delay()), Promise.resolve())
  .then(() => {
    fs.writeFileSync(output, Array.from(organizations).sort().join("\n"));
  });
