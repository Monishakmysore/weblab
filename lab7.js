// Lab 7 (d): create a hash from a string with crypto.createHash()
// Run it in a terminal:  node hash.js

const crypto = require("crypto");     // Node's built-in crypto module

const text = "MRIT Web Technology Lab";

// createHash(algorithm) -> update(text) -> digest("hex")
const md5 = crypto.createHash("md5").update(text).digest("hex");
const sha1 = crypto.createHash("sha1").update(text).digest("hex");
const sha256 = crypto.createHash("sha256").update(text).digest("hex");

console.log("Text    : " + text);
console.log("MD5     : " + md5 + "  (" + md5.length + " hex digits)");
console.log("SHA-1   : " + sha1 + "  (" + sha1.length + " hex digits)");
console.log("SHA-256 : " + sha256 + "  (" + sha256.length + " hex digits)");

// The same bytes, written in base64 instead of hex: shorter text
const b64 = crypto.createHash("sha256").update(text).digest("base64");
console.log("SHA-256 in base64 : " + b64);

// Same input -> same hash, every time
const again = crypto.createHash("sha256").update(text).digest("hex");
console.log("Same text again, same hash? " + (again === sha256));

// One letter changed ("Lab" -> "lab") -> a completely different hash
const changed = "MRIT Web Technology lab";
const sha256b = crypto.createHash("sha256").update(changed).digest("hex");
console.log("Changed : " + changed);
console.log("SHA-256 : " + sha256b);
console.log("Same hash? " + (sha256b === sha256));