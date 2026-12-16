import { readFileSync } from "node:fs";
import path from "node:path";

export function loadFaviconManifest(): Record<string, string> {
  try {
    const file = path.join(process.cwd(), "src", "generated", "favicon-manifest.json");
    const parsed = JSON.parse(readFileSync(file, "utf8")) as unknown;
    if (!parsed || typeof parsed !== "object") return {};
    const manifest: Record<string, string> = {};
    for (const [host, value] of Object.entries(parsed)) {
      if (typeof value === "string" && value.startsWith("/favicons/")) manifest[host] = value;
    }
    return manifest;
  } catch {
    return {};
  }
}

export function faviconSrc(link: string, manifest: Record<string, string>): string {
  try {
    const host = new URL(link).hostname.toLowerCase();
    return manifest[host] ?? "/favicons/generic.svg";
  } catch {
    return "/favicons/generic.svg";
  }
}
