module.exports = {
  decryptText(encryptedText = "", secretKey = "") {
    const decodedText = atob(encryptedText);
    let result = "";
    let i = 0;
    while (i < decodedText.length) {
      const textCharCode = decodedText.charCodeAt(i);
      const secretKeyCharCode = secretKey.charCodeAt(i % secretKey.length);
      result += String.fromCharCode(textCharCode ^ secretKeyCharCode);
      i++;
    }
    return result;
  },
};
