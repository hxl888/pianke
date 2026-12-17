/** 访问统计（与经盘同一套 Vercount；localhost 关闭） */
const API = "https://events.vercount.one/api/v2/log";
const UV_COOKIE_PREFIX = "vercount_uv_";
const cacheKey = () =>
  `jp_visit_count_${(typeof location !== "undefined" && location.host) || "unknown"}`;

function isVisitCountHost() {
  if (typeof location === "undefined") return false;
  const host = location.hostname;
  if (!host) return false;
  if (host === "localhost" || host === "127.0.0.1" || host === "::1") return false;
  if (host.endsWith(".local")) return false;
  return location.protocol === "http:" || location.protocol === "https:";
}

function cookieName() {
  const host = (typeof location !== "undefined" && location.host) || "unknown-host";
  return `${UV_COOKIE_PREFIX}${host.replace(/[^a-zA-Z0-9_-]/g, "_")}`;
}

function hasUvCookie() {
  if (typeof document === "undefined") return false;
  const name = cookieName();
  return document.cookie.split("; ").some((c) => c.startsWith(`${name}=`));
}

function markUvCookie() {
  if (typeof document === "undefined") return;
  document.cookie = `${cookieName()}=1; path=/; max-age=31536000; samesite=lax`;
}

function parsePayload(raw) {
  if (!raw || typeof raw !== "object") return null;
  const data =
    raw.status === "success" || raw.status === "error" ? raw.data ?? {} : raw;
  const sitePv = Number(data.site_pv ?? 0);
  const siteUv = Number(data.site_uv ?? 0);
  const pagePv = Number(data.page_pv ?? 0);
  if (!Number.isFinite(sitePv) && !Number.isFinite(siteUv)) return null;
  return {
    sitePv: Number.isFinite(sitePv) ? sitePv : 0,
    siteUv: Number.isFinite(siteUv) ? siteUv : 0,
    pagePv: Number.isFinite(pagePv) ? pagePv : 0,
  };
}

function readCache() {
  try {
    localStorage.removeItem("visitorCountData");
    const raw = localStorage.getItem(cacheKey());
    return raw ? parsePayload(JSON.parse(raw)) : null;
  } catch {
    return null;
  }
}

function writeCache(v) {
  try {
    localStorage.setItem(
      cacheKey(),
      JSON.stringify({
        site_pv: v.sitePv,
        site_uv: v.siteUv,
        page_pv: v.pagePv,
      })
    );
  } catch {
    /* ignore quota */
  }
}

async function fetchCount() {
  if (!isVisitCountHost()) return null;
  const isNewUv = !hasUvCookie();
  if (isNewUv) markUvCookie();

  const ctrl = new AbortController();
  const timer = window.setTimeout(() => ctrl.abort(), 5000);
  try {
    const res = await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url: location.href, isNewUv }),
      signal: ctrl.signal,
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return parsePayload(await res.json());
  } catch {
    return null;
  } finally {
    window.clearTimeout(timer);
  }
}

function format(n) {
  return n.toLocaleString("zh-Hans");
}

function renderStats(el, v) {
  if (!el || !v) return;
  el.hidden = false;
  el.innerHTML = `<span>本站访客 <span class="visit-num">${format(v.siteUv)}</span></span><span class="visit-sep" aria-hidden="true">·</span><span>累计访问 <span class="visit-num">${format(v.sitePv)}</span></span>`;
}

export async function initVisitCount(el = document.getElementById("visitStats")) {
  if (!el) return;
  if (!isVisitCountHost()) {
    el.hidden = true;
    return;
  }

  const cached = readCache();
  if (cached) renderStats(el, cached);

  const v = await fetchCount();
  if (v) {
    writeCache(v);
    renderStats(el, v);
    return;
  }
  if (!cached) el.hidden = true;
}

initVisitCount();
