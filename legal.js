(function() {
  var root = document.documentElement, titleDe = document.title;
  function apply() {
    var lang = location.hash === "#en" ? "en" : "de";
    root.lang = lang;
    document.title = lang === "en" ? root.dataset.titleEn : titleDe;
    document.querySelectorAll("[data-set]").forEach(function(a) {
      if (a.dataset.set === lang) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
    });
  }
  apply();
  document.addEventListener("DOMContentLoaded", apply);
  addEventListener("hashchange", apply);
  document.addEventListener("click", function(e) {
    var a = e.target.closest && e.target.closest("[data-set]");
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    history.replaceState(null, "", a.dataset.set === "en" ? "#en" : location.pathname);
    apply();
  });
})();
