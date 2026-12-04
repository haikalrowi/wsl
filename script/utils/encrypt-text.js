module.exports = {
  encryptText(text = "", secretKey = "") {
    let result = "";
    let i = 0;
    while (i < text.length) {
      const textCharCode = text.charCodeAt(i);
      const secretKeyCharCode = secretKey.charCodeAt(i % secretKey.length);
      result += String.fromCharCode(textCharCode ^ secretKeyCharCode);
      i++;
    }
    return btoa(result);
  },
};
