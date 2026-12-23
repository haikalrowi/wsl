const fs = require("node:fs"),
  md = String.raw,
  output = `${process.argv[1]}.md`,
  packages = md`
@mantine/hooks@^9.0.0
react-dom@^19.0.0
react@^18.0.0
scheduler@^0.x.x
  `,
  repositories = /** @type {Set<string>} */ (new Set()),
  { delay } = require("#utils/delay.js"),
  {
    gitSuffixPattern,
    ownerPattern,
    packagePattern,
    repositoryPattern,
    versionPattern,
    whitespacePattern,
  } = require("#utils/patterns.js");
Array.from(packages.split(whitespacePattern).slice(1, -1), (package_) => {
  return () => {
    return fetch(`https://unpkg.com/${package_}/package.json`)
      .then((response) => response.text())
      .then((text) => {
        const name = package_.replace(packagePattern, "$1");
        const version = text.match(versionPattern)?.[1];
        return fetch(`https://registry.npmjs.org/${name}/${version}`);
      })
      .then((response) => Promise.all([response, response.text()]))
      .then(([response, text]) => {
        const path = text
          .match(repositoryPattern)?.[1]
          .replace(gitSuffixPattern, "");
        const repository = path && `https://github.com/${path}`;
        const [owner, username] = repository?.match(ownerPattern) || [];
        if (owner) {
          repositories.add(`- ${owner}##${username}`);
        }
        repositories.add(`- ${repository}#?${package_}`);
        console.log(response.url, "ok");
      });
  };
})
  .reduce((a, b) => a.then(b).then(() => delay()), Promise.resolve())
  .then(() => {
    fs.writeFileSync(output, Array.from(repositories).sort().join("\n"));
  });
