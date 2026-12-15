import fs from "node:fs";
import path from "node:path";
import AdmZip from "adm-zip";

const bundlePath = path.join(process.cwd(), "brar-website-assets.zip");

if (!fs.existsSync(bundlePath)) {
  console.log("Brar photo bundle not added yet; skipping optional asset extraction.");
} else {
  const zip = new AdmZip(bundlePath);
  zip.extractAllTo(process.cwd(), true);
  console.log("Brar website photo assets extracted into public/images.");
}
