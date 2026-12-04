module.exports = {
  lcg(seed = 0) {
    let state = seed | 0;
    return () => (state = (Math.imul(1103515245, state) + 12345) | 0) >>> 1;
  },
};
