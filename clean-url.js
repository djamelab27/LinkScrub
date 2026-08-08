const EXACT_TRACKING_PARAMETERS = new Set([
  "_hsenc",
  "_hsmi",
  "dclid",
  "fbclid",
  "gbraid",
  "gclid",
  "hsctatracking",
  "igshid",
  "li_fat_id",
  "mc_cid",
  "mc_eid",
  "msclkid",
  "oly_anon_id",
  "oly_enc_id",
  "rb_clickid",
  "s_cid",
  "si",
  "ttclid",
  "twclid",
  "vero_id",
  "wbraid",
  "wickedid",
  "yclid"
]);

const TRACKING_PARAMETER_PREFIXES = ["utm_"];

export function isTrackingParameter(name) {
  const normalizedName = name.toLowerCase();

  return (
    EXACT_TRACKING_PARAMETERS.has(normalizedName) ||
    TRACKING_PARAMETER_PREFIXES.some((prefix) =>
      normalizedName.startsWith(prefix)
    )
  );
}

export function cleanUrl(rawUrl) {
  let url;

  try {
    url = new URL(rawUrl);
  } catch {
    return { cleanedUrl: rawUrl, removed: [] };
  }

  if (url.protocol !== "http:" && url.protocol !== "https:") {
    return { cleanedUrl: rawUrl, removed: [] };
  }

  const removed = [];

  for (const name of [...url.searchParams.keys()]) {
    if (!isTrackingParameter(name)) continue;

    removed.push(name);
    url.searchParams.delete(name);
  }

  return {
    cleanedUrl: url.toString(),
    removed: [...new Set(removed)]
  };
}
