(function () {
  function activate(tabs, panels, index) {
    tabs.forEach(function (tab, i) {
      var on = i === index;
      tab.classList.toggle("uk-active", on);
      var link = tab.querySelector("a");
      if (link) link.setAttribute("aria-selected", on ? "true" : "false");
    });
    panels.forEach(function (panel, i) {
      panel.classList.toggle("uk-active", i === index);
    });
  }

  document.querySelectorAll(".uk-tab").forEach(function (tablist) {
    var panels = tablist.nextElementSibling;
    if (!panels || !panels.classList.contains("uk-switcher")) return;

    var tabs = Array.prototype.slice.call(tablist.children);
    var items = Array.prototype.slice.call(panels.children);

    tablist.setAttribute("role", "tablist");
    tabs.forEach(function (tab, i) {
      var link = tab.querySelector("a");
      if (link) {
        link.setAttribute("role", "tab");
        link.setAttribute("href", "#lang-" + i);
      }
      tab.addEventListener("click", function (event) {
        event.preventDefault();
        activate(tabs, items, i);
      });
    });

    activate(tabs, items, 0);
  });
})();
