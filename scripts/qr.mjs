import QRCode from "qrcode";
import { isIP } from "node:net";
import { writeFile } from "node:fs/promises";

const input = process.argv[2];
let url;
try {
  url = new URL(input);
} catch {
  // Report invalid and missing arguments together below.
}
if (
  !url ||
  url.protocol !== "https:" ||
  url.username ||
  url.password ||
  !url.hostname.includes(".") ||
  isIP(url.hostname) ||
  /(^|\.)(localhost|local|test|example|invalid|internal|example\.(com|org|net))\.?$/i.test(
    url.hostname,
  )
) {
  console.error(
    "Supply the actual deployed HTTPS domain. Local, example and IP addresses are excluded.",
  );
  process.exit(1);
}
const png = await QRCode.toBuffer(url.href, {
  type: "png",
  errorCorrectionLevel: "H",
  width: 2048,
  margin: 4,
  color: { dark: "#100D19", light: "#FFFFFF" },
});
await writeFile("surprise-qr.png", png);
console.log("Saved surprise-qr.png (2048 × 2048). Scan it on your phone before printing.");
