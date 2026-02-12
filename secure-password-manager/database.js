const fs = require("fs");
const { encrypt, decrypt } = require("./crypto");

const VAULT_FILE = "vault.enc";

function saveVault(data, masterPassword) {
  const encrypted = encrypt(JSON.stringify(data), masterPassword);
  fs.writeFileSync(VAULT_FILE, encrypted);
}

function loadVault(masterPassword) {
  if (!fs.existsSync(VAULT_FILE)) return [];

  const encrypted = fs.readFileSync(VAULT_FILE, "utf8");
  const decrypted = decrypt(encrypted, masterPassword);
  return JSON.parse(decrypted);
}

module.exports = { saveVault, loadVault };
