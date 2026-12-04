const fs = require("node:fs"),
  output = `${process.argv[1]}.md`,
  commits = /** @type {Set<string>} */ (new Set()),
  { djb2 } = require("#utils/djb2.js"),
  { lcg } = require("#utils/lcg.js"),
  random = lcg(djb2("")),
  getRc = (length = 0) => {
    const a9 = `ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_`;
    const knownCharacters = a9.split("");
    return Array.from(
      { length: length },
      () => knownCharacters[Math.floor(random() % knownCharacters.length)],
    ).join("");
  },
  { encryptText } = require("#utils/encrypt-text.js"),
  { decryptText } = require("#utils/decrypt-text.js"),
  encryptedUrl = "AAAAAAAAAAAUGxZbBQtaCRtAERkKAREKC0oRHgAZSwZACxVaTxoXSg==",
  decryptedUrl = decryptText(encryptedUrl, ""),
  { delay } = require("#utils/delay.js"),
  { getError } = require("#utils/get-error.js");
Array.from({ length: 100 }, (_, index) => {
  return () => {
    const rc = getRc(10);
    return fetch(decryptedUrl.replace("<rc>", rc), {
      headers: {
        "user-agent": "",
      },
    })
      .then((response) => response.json().catch(getError))
      .then((json) => {
        console.log(index, rc, json);
        if (json) {
          commits.add(JSON.stringify([index, rc, json]));
        }
      });
  };
})
  .reduce((a, b) => a.then(b).then(() => delay(3072)), Promise.resolve())
  .then(() => {
    fs.writeFileSync(output, Array.from(commits).sort().join("\n"));
  });
