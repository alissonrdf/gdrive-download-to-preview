const endpoints = [
  "https://drive.google.com/uc",
  "https://drive.usercontent.google.com/download",
  "https://drive.google.com/open",
];

// Match patterns include the query string. Its semantics are checked on click.
export const targets = endpoints.map((endpoint) => endpoint + "?*");

const token = /^[A-Za-z0-9_-]+$/;

export function previewUrl(link) {
  if (typeof link !== "string" || /[\p{Cc}\s\\]/u.test(link)) return null;

  // Reject credentials, escaped host names and paths normalized by the URL parser.
  const raw = /^https:\/\/[a-z0-9.]+(?::443)?(\/[^?#]*)\?/i.exec(link);
  if (!raw) return null;

  let url;
  try {
    url = new URL(link);
  } catch {
    return null;
  }
  if (raw[1] !== url.pathname || !endpoints.includes(url.origin + url.pathname))
    return null;

  const params = url.searchParams;
  const ids = params.getAll("id");
  const keys = params.getAll("resourcekey");
  const modes = params.getAll("export");
  if (ids.length !== 1 || !token.test(ids[0])) return null;
  if (keys.length > 1 || (keys.length && !token.test(keys[0]))) return null;
  if (modes.length > 1 || (modes.length && modes[0] !== "download"))
    return null;

  const preview = new URL(
    "https://drive.google.com/file/d/" + ids[0] + "/view",
  );
  if (keys.length) preview.searchParams.set("resourcekey", keys[0]);
  return preview.href;
}
