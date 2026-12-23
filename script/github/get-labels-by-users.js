const fs = require("node:fs"),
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
        const details = new Set([
          `\`${user}\``,
          ...Array.from(text.matchAll(labelPattern), ([, label]) => label),
        ]);
        labels.add(
          `- ![${user}](https://github.com/${user}.png)<br>(${Array.from(details)})`,
        );
        console.log(response.url, "ok");
      });
  };
})
  .reduce((a, b) => a.then(b).then(() => delay()), Promise.resolve())
  .then(() => {
    fs.writeFileSync(output, Array.from(labels).sort().join("\n"));
  });
