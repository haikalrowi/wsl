module.exports = {
  getError(/** @type {unknown} */ error) {
    if (error instanceof Error) {
      return JSON.stringify([error.name, error.message]);
    }
  },
};
