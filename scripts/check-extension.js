import { access, readFile } from "node:fs/promises";

const manifest = JSON.parse(await readFile("manifest.json", "utf8"));
const requiredFiles = [
  manifest.action.default_popup,
  ...Object.values(manifest.icons),
  ...Object.values(manifest.action.default_icon)
];

for (const file of new Set(requiredFiles)) {
  await access(file);
}

if (manifest.manifest_version !== 3) {
  throw new Error("LinkScrub must use Manifest V3.");
}

const allowedPermissions = new Set(["activeTab", "clipboardWrite"]);
const unexpectedPermissions = manifest.permissions.filter(
  (permission) => !allowedPermissions.has(permission)
);

if (unexpectedPermissions.length) {
  throw new Error(`Unexpected permissions: ${unexpectedPermissions.join(", ")}`);
}

console.log("Manifest and extension files look good.");
