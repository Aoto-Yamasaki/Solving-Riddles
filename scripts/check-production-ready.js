import fs from "node:fs";

const envPath = new URL("../.env", import.meta.url);

if (fs.existsSync(envPath)) {
  const env = fs.readFileSync(envPath, "utf8");

  for (const line of env.split(/\r?\n/)) {
    const match = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)=(.*)\s*$/);

    if (!match || process.env[match[1]]) {
      continue;
    }

    process.env[match[1]] = match[2].trim().replace(/^"|"$/g, "");
  }
}

const requiredGoogleFormEnv = [
  "VITE_GOOGLE_FORM_ACTION_URL",
  "VITE_GOOGLE_FORM_ENTRY_NAME",
  "VITE_GOOGLE_FORM_ENTRY_GRADE",
  "VITE_GOOGLE_FORM_ENTRY_PART",
  "VITE_GOOGLE_FORM_ENTRY_THOUGHT",
  "VITE_SITE_ACCESS_TOKEN"
];
const braille = fs.readFileSync(new URL("../src/config/braillePuzzle.ts", import.meta.url), "utf8");

const missingGoogleFormEnv = requiredGoogleFormEnv.filter((key) => !process.env[key]);

if (missingGoogleFormEnv.length > 0) {
  console.warn(`Google Form integration is not fully configured: ${missingGoogleFormEnv.join(", ")}`);
}

if (process.env.CHECK_PLACEHOLDERS === "1" && braille.includes("TODO_PRODUCTION_BRAILLE")) {
  throw new Error("Production braille puzzle is still marked TODO.");
}
