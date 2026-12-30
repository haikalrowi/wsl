module.exports = {
  delay(delay = 404) {
    return new Promise((resolve) => {
      setTimeout(resolve, delay);
    });
  },
};
