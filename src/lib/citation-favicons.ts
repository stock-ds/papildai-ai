// Download citation favicons at build time and serve them from this site.
// Never hotlink, and never call a third-party favicon service.
import { lookup } from "node:dns/promises";
import { mkdir, readdir, readFile, rename, unlink, writeFile } from "node:fs/promises";
import { existsSync, readFileSync } from "node:fs";
import { isIP } from "node:net";
import path from "node:path";

const TIMEOUT_MS = 8000;
const DNS_TIMEOUT_MS = 4000;
const MAX_ICON_BYTES = 200_000;
const MAX_HTML_BYTES = 150_000;
const GENERIC = "/favicons/generic.svg";

const EXTENSIONS = ["png", "ico", "svg", "webp", "gif", "jpg"] as const;
type IconKind = (typeof EXTENSIONS)[number];

export async function fetchCitationFavicons(root: string): Promise<void> {
  const outDir = path.join(root, "public", "favicons");
  const manifestPath = path.join(root, "src", "generated", "favicon-manifest.json");
  await mkdir(outDir, { recursive: true });
  await mkdir(path.dirname(manifestPath), { recursive: true });

  const hosts = await collectHosts(path.join(root, "src", "content", "supplements"));
  const manifest: Record<string, string> = {};

  await Promise.all(
    hosts.map(async (host) => {
      manifest[host] = await fetchHost(host, outDir);
    }),
  );

  const ordered = Object.fromEntries(
    Object.keys(manifest)
      .sort()
      .map((host) => [host, manifest[host]]),
  );
  await writeFile(manifestPath, `${JSON.stringify(ordered, null, 2)}\n`);

  const saved = Object.values(ordered).filter((value) => value !== GENERIC).length;
  const generic = Object.values(ordered).length - saved;
  console.log(`citation favicons: ${saved} saved, ${generic} generic (${hosts.length} hosts)`);
}

async function collectHosts(dir: string): Promise<string[]> {
  if (!existsSync(dir)) return [];
  const hosts = new Set<string>();
  const files = await readdir(dir);
  for (const file of files) {
    if (!file.endsWith(".md")) continue;
    const raw = await readFile(path.join(dir, file), "utf8");
    const frontmatter = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
    if (!frontmatter) continue;
    const citations = frontmatter[1].split(/^citations:\s*$/m)[1];
    if (!citations) continue;
    for (const match of citations.matchAll(/^\s+link:\s+["']?(https?:\/\/\S+?)["']?\s*$/gm)) {
      try {
        const url = new URL(match[1]);
        if (url.protocol !== "https:" && url.protocol !== "http:") continue;
        const host = url.hostname.toLowerCase().replace(/\.$/, "");
        if (!safeHost(host)) continue;
        hosts.add(host);
      } catch {
        // Skip a malformed citation link. The build still succeeds.
      }
    }
  }
  return [...hosts].sort();
}

function safeHost(host: string): boolean {
  if (!/^[a-z0-9.-]+$/.test(host) || host.includes("..")) return false;
  if (host === "localhost" || host.endsWith(".localhost") || host.endsWith(".local")) return false;
  if (isIP(host)) return !isPrivateAddress(host);
  return true;
}

async function fetchHost(host: string, outDir: string): Promise<string> {
  try {
    if (!(await resolvesToPublic(host))) return cachedOrGeneric(host, outDir);
    const page = await fetchBytes(`https://${host}/`, MAX_HTML_BYTES, true);
    const candidates = page ? iconCandidates(page.bytes.toString("utf8"), page.finalUrl, host) : [];
    candidates.push(`https://${host}/favicon.ico`);
    const seen = new Set<string>();
    for (const candidate of candidates) {
      if (seen.has(candidate)) continue;
      seen.add(candidate);
      if (isFaviconService(candidate)) continue;
      const icon = await fetchBytes(candidate, MAX_ICON_BYTES, false);
      if (!icon) continue;
      const kind = imageKind(icon.bytes);
      if (!kind) continue;
      const filename = `${host}.${kind}`;
      await writeIcon(path.join(outDir, filename), icon.bytes);
      for (const ext of EXTENSIONS) {
        if (ext === kind) continue;
        const stale = path.join(outDir, `${host}.${ext}`);
        if (existsSync(stale)) await unlink(stale).catch(() => undefined);
      }
      return `/favicons/${filename}`;
    }
  } catch (error) {
    console.warn(
      `citation favicon ${host}: ${error instanceof Error ? error.message : "failed"}`,
    );
  }
  return cachedOrGeneric(host, outDir);
}

function cachedOrGeneric(host: string, outDir: string): string {
  for (const ext of EXTENSIONS) {
    const file = path.join(outDir, `${host}.${ext}`);
    if (!existsSync(file)) continue;
    try {
      const bytes = readFileSync(file);
      if (bytes.length > 16 && imageKind(bytes) === ext) return `/favicons/${host}.${ext}`;
    } catch {
      // Fall through to the generic icon.
    }
  }
  return GENERIC;
}

async function writeIcon(file: string, bytes: Buffer): Promise<void> {
  const tmp = `${file}.${process.pid}.tmp`;
  await writeFile(tmp, bytes);
  await rename(tmp, file);
}

async function resolvesToPublic(host: string): Promise<boolean> {
  if (isIP(host)) return !isPrivateAddress(host);
  try {
    const records = await Promise.race([
      lookup(host, { all: true, verbatim: true }),
      new Promise<never>((_, reject) => {
        setTimeout(() => reject(new Error("dns timeout")), DNS_TIMEOUT_MS);
      }),
    ]);
    return records.length > 0 && records.every((record) => !isPrivateAddress(record.address));
  } catch {
    return false;
  }
}

function isPrivateAddress(address: string): boolean {
  const ip = address.toLowerCase().replace(/^::ffff:/, "");
  if (ip === "::1" || ip === "::") return true;
  if (ip.startsWith("fc") || ip.startsWith("fd") || ip.startsWith("fe80:")) return true;
  const parts = ip.split(".").map((part) => Number(part));
  if (parts.length !== 4 || parts.some((part) => !Number.isInteger(part) || part < 0 || part > 255)) {
    return ip.includes(":") ? false : true;
  }
  const [a, b] = parts;
  return (
    a === 0 ||
    a === 10 ||
    a === 127 ||
    (a === 100 && b >= 64 && b <= 127) ||
    (a === 169 && b === 254) ||
    (a === 172 && b >= 16 && b <= 31) ||
    (a === 192 && b === 168)
  );
}

function isFaviconService(value: string): boolean {
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    return true;
  }
  if (url.protocol !== "https:") return true;
  const host = url.hostname.toLowerCase();
  const pathname = url.pathname.toLowerCase();
  if (host === "icons.duckduckgo.com") return true;
  if (host.endsWith("gstatic.com") && pathname.includes("favicon")) return true;
  if ((host === "google.com" || host.endsWith(".google.com")) && pathname.includes("/s2/favicons")) {
    return true;
  }
  if (host.includes("faviconkit") || host.includes("favicons.githubusercontent")) return true;
  return false;
}

async function fetchBytes(
  url: string,
  limit: number,
  truncate: boolean,
): Promise<{ bytes: Buffer; finalUrl: string } | null> {
  if (isFaviconService(url)) return null;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const response = await fetch(url, {
      signal: controller.signal,
      redirect: "follow",
      headers: {
        accept: "image/png,image/webp,image/gif,image/x-icon,image/svg+xml,text/html;q=0.8,*/*;q=0.5",
        "user-agent":
          "Mozilla/5.0 (compatible; PapildAI-favicon-fetch/1.0; +https://papildai.fyi/)",
      },
    });
    if (!response.ok || !response.body) return null;
    const finalUrl = response.url;
    if (!finalUrl.startsWith("https://")) return null;
    let finalHost = "";
    try {
      finalHost = new URL(finalUrl).hostname;
    } catch {
      return null;
    }
    if (!safeHost(finalHost) || !(await resolvesToPublic(finalHost))) return null;
    const reader = response.body.getReader();
    const chunks: Uint8Array[] = [];
    let total = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (!value) continue;
      total += value.byteLength;
      if (total > limit) {
        await reader.cancel();
        if (!truncate) return null;
        const room = limit - (total - value.byteLength);
        if (room > 0) chunks.push(value.subarray(0, room));
        return { bytes: Buffer.concat(chunks), finalUrl };
      }
      chunks.push(value);
    }
    if (total < 8) return null;
    return { bytes: Buffer.concat(chunks), finalUrl };
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

function iconCandidates(html: string, base: string, host: string): string[] {
  const headEnd = html.toLowerCase().indexOf("</head>");
  const head = html.slice(0, headEnd === -1 ? MAX_HTML_BYTES : headEnd);
  const tags = head.match(/<link\b[^>]*>/gi) ?? [];
  const found: { href: string; score: number }[] = [];
  for (const tag of tags) {
    const rel = (attr(tag, "rel") ?? "").toLowerCase();
    if (!/\bicon\b/.test(rel)) continue;
    const href = attr(tag, "href");
    if (!href || href.startsWith("data:")) continue;
    let absolute: URL;
    try {
      absolute = new URL(href, base);
    } catch {
      continue;
    }
    if (absolute.protocol !== "https:") continue;
    if (isFaviconService(absolute.href)) continue;
    const sizes = (attr(tag, "sizes") ?? "").toLowerCase();
    let score = 10;
    if (rel === "icon" || rel.includes("shortcut")) score += 20;
    if (/(^|\s)(16x16|32x32)(\s|$)/.test(sizes)) score += 15;
    if (sizes.includes("192") || sizes.includes("180")) score -= 4;
    if (absolute.hostname.toLowerCase() === host) score += 5;
    if (absolute.pathname.endsWith(".png")) score += 8;
    if (absolute.pathname.endsWith(".svg")) score += 6;
    if (absolute.pathname.endsWith(".ico")) score += 4;
    found.push({ href: absolute.href, score });
  }
  found.sort((a, b) => b.score - a.score);
  return found.slice(0, 4).map((item) => item.href);
}

function attr(tag: string, name: string): string | null {
  const match = tag.match(new RegExp(`${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, "i"));
  if (!match) return null;
  return match[1] ?? match[2] ?? match[3] ?? null;
}

function imageKind(bytes: Buffer): IconKind | null {
  if (bytes.length < 8) return null;
  if (bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47) return "png";
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return "jpg";
  const gif = bytes.subarray(0, 6).toString("ascii");
  if (gif === "GIF87a" || gif === "GIF89a") return "gif";
  if (bytes.subarray(0, 4).toString("ascii") === "RIFF" && bytes.subarray(8, 12).toString("ascii") === "WEBP") {
    return "webp";
  }
  if (bytes[0] === 0x00 && bytes[1] === 0x00 && (bytes[2] === 0x01 || bytes[2] === 0x02) && bytes[3] === 0x00) {
    return "ico";
  }
  const text = bytes.toString("utf8").trimStart().toLowerCase();
  if ((text.startsWith("<svg") || text.startsWith("<?xml")) && text.includes("<svg") && svgSafe(text)) {
    return "svg";
  }
  return null;
}

function svgSafe(svg: string): boolean {
  if (svg.includes("<script") || svg.includes("javascript:") || svg.includes("<foreignobject")) return false;
  if (svg.includes("<iframe") || svg.includes("<embed") || svg.includes("<object")) return false;
  if (/\bon[a-z]+\s*=/.test(svg)) return false;
  if (/https?:\/\//.test(svg) || svg.includes("url(")) return false;
  return true;
}
