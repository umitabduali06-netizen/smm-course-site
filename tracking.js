document.addEventListener("DOMContentLoaded", () => {
  const zoneLog = document.getElementById("zoneLog");
  const hotEls = Array.from(document.querySelectorAll(".hot"));
  const counts = new Map();

  if (hotEls.length === 0) return;

  function clearMostViewed() {
    hotEls.forEach(el => el.classList.remove("most-viewed"));
  }

  hotEls.forEach(el => {
    el.addEventListener("mouseenter", () => {
      const zone = el.getAttribute("data-zone") || "unknown";
      const next = (counts.get(zone) || 0) + 1;
      counts.set(zone, next);

      // top zone
      let topZone = zone, topCount = next;
      for (const [z, c] of counts.entries()) {
        if (c > topCount) { topZone = z; topCount = c; }
      }

      if (zoneLog) {
        zoneLog.textContent =
          `Соңғы аймақ: ${zone} | Санақ: ${next} | TOP: ${topZone} (${topCount})`;
      }

      clearMostViewed();
      const topEl = hotEls.find(x => (x.getAttribute("data-zone") || "unknown") === topZone);
      if (topEl) topEl.classList.add("most-viewed");
    });
  });
});
