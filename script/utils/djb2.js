module.exports = {
  djb2(text = "") {
    let hash = 5381;
    let i = 0;
    while (i < text.length) {
      hash = ((hash << 5) + hash + text.charCodeAt(i++)) >>> 0;
    }
    return hash;
  },
};
