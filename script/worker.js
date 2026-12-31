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
    const messages = new Set();
    worker.on("message", ([username]) => {
      messages.add(username);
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
    worker.on("message", ([labels2]) => {
      messages.set(argv[messages.size], labels2);
    });
    await waitWorker(worker);
    return messages;
  };
Promise.resolve()
  .then(() => a(input))
  .then((a) => Promise.all([b(Array.from(a))]))
  .then(([b]) => {
    fs.writeFileSync(
      output,
      JSON.stringify(
        b.entries().reduce(
          (previous, [username, labels2]) => ({
            ...previous,
            [username]: { labels2: labels2 },
          }),
          {},
        ),
        null,
        2,
      ),
    );
  });
