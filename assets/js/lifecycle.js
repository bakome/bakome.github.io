(function () {
  var root = document.querySelector(".lifecycle");
  if (!root) return;

  var items = root.querySelectorAll(".lifecycle-steps li");
  var nodes = root.querySelectorAll(".lifecycle-node");

  function select(index) {
    items.forEach(function (item, i) {
      var on = i === index;
      item.classList.toggle("is-on", on);
      var button = item.querySelector("button");
      if (button) button.setAttribute("aria-pressed", on ? "true" : "false");
    });
    nodes.forEach(function (node, i) {
      node.classList.toggle("is-on", i === index);
    });
  }

  items.forEach(function (item, index) {
    var button = item.querySelector("button");
    if (!button) return;
    button.addEventListener("click", function () {
      select(index);
    });
  });

  select(0);
})();
