(function () {
  var root = document.getElementById("heuristic");
  if (!root) return;

  var title = document.getElementById("heuristic-title");
  var text = document.getElementById("heuristic-text");
  var again = document.getElementById("heuristic-again");
  var pool = [];
  var last = -1;

  function show(index) {
    var item = pool[index];
    if (!item) return;
    last = index;
    title.textContent = item.title;
    text.textContent = "";
    var paragraph = document.createElement("p");
    paragraph.textContent = item.text;
    text.appendChild(paragraph);
  }

  function pick() {
    if (!pool.length) return;
    if (pool.length === 1) {
      show(0);
      return;
    }
    var index = last;
    while (index === last) {
      index = Math.floor(Math.random() * pool.length);
    }
    show(index);
  }

  fetch(root.getAttribute("data-pool"))
    .then(function (response) {
      if (!response.ok) throw new Error("heuristics");
      return response.json();
    })
    .then(function (items) {
      if (!Array.isArray(items) || !items.length) return;
      pool = items;
      pick();
    })
    .catch(function () {});

  if (again) again.addEventListener("click", pick);
})();
