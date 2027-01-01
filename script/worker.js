const fs = require("node:fs"),
  worker_threads = require("node:worker_threads"),
  input = process.argv.slice(2),
  output = `${process.argv[1]}.json`,
  waitWorker = (/** @type {worker_threads.Worker} */ worker) => {
    return new Promise((resolve, reject) => {
      worker.on("exit", resolve);
      worker.on("error", reject);
    });
  },
  a = async (/** @type {string[]} */ argv) => {
    const worker = new worker_threads.Worker(
      "./npmjs/get-repositories-by-packages.js",
      { argv: argv },
    );
    const messages = new Map();
    worker.on("message", ([username, git, package2]) => {
      messages.set(username, {
        ...messages.get(username),
        [git]: [...(messages.get(username)?.[git] || []), package2],
      });
    });
    await waitWorker(worker);
    return messages;
  },
  b = async (/** @type {string[]} */ argv) => {
    const worker = new worker_threads.Worker(
      "./github/get-labels-by-users.js",
      { argv: argv },
    );
    const messages = new Map();
    worker.on("message", ([username, labels2]) => {
      messages.set(username, labels2);
    });
    await waitWorker(worker);
    return messages;
  },
  c = async (/** @type {string[]} */ argv) => {
    const worker = new worker_threads.Worker(
      "./github/get-sponsors-by-users.js",
      { argv: argv },
    );
    const messages = new Map();
    worker.on("message", ([username, sponsor, filter]) => {
      messages.set(username, { ...messages.get(username), [sponsor]: filter });
    });
    await waitWorker(worker);
    return messages;
  };
Promise.resolve()
  .then(() => a(input))
  .then((aa) => {
    return [
      () => b(Array.from(aa.keys())),
      () => c(Array.from(aa.keys())),
    ].reduce(
      async (previous, promise) => [...(await previous), await promise()],
      Promise.resolve([aa]),
    );
  })
  .then(([aa, bb, cc]) => {
    fs.writeFileSync(
      output,
      JSON.stringify(
        Array.from(aa.keys())
          .sort()
          .reduce(
            (previous, username) => ({
              ...previous,
              [username]: {
                packages: aa.get(username),
                labels2: bb.get(username),
                sponsors: cc.get(username),
              },
            }),
            {},
          ),
        null,
        2,
      ),
    );
  });
