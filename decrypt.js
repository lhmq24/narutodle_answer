import CryptoJS from "crypto-js";

// Game modes
const GAMES = [
  "https://narutodle.apimeko.link/games/classic/answer?utc=-6",
  "https://narutodle.apimeko.link/games/eye/answer?utc=-6",
  "https://narutodle.apimeko.link/games/jutsu/answer?utc=-6",
  "https://narutodle.apimeko.link/games/quote/answer?utc=-6",
];

const password = "QhDZJfngdx";

// Fetch encrypted results
for (const game of GAMES) {
  const response = await fetch(game);
  const encrypted = await response.text();

  // Decrypt
  const bytes = CryptoJS.AES.decrypt(encrypted, password);
  const decrypted = bytes.toString(CryptoJS.enc.Utf8);

  // Print results
  console.log(`${game.split("/")[4]}`);
  const parsed = JSON.parse(decrypted);
  console.log(parsed.yesterday);
  console.log("================================");
}

