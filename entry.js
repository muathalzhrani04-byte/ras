// The parent carries public navigation only. No employee data or login messages.
const frame = document.querySelector("iframe");
const site = new URL("https://ras-operations.abadi5773.chatgpt.site/");
const params = new URLSearchParams(location.search);
if (params.get("compact") === "1") site.searchParams.set("compact","1");
if (["X","Instagram","Facebook"].includes(params.get("platform"))) site.searchParams.set("platform",params.get("platform"));
if (location.hash.startsWith("#check=") && location.hash.length <= 600) {
  site.hash = location.hash;
  history.replaceState(null,"",location.pathname+location.search);
}
window.addEventListener("message", event => {
  if (event.origin !== site.origin || event.source !== frame.contentWindow) return;
  if (event.data === "ras-session-unavailable") location.replace(site.href);
});
frame.src = site.href;
