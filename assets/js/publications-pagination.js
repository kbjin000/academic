(function () {
  "use strict";
  var list = document.querySelector("[data-publication-list]");
  var navigation = document.querySelector("[data-publication-pagination]");
  if (!list || !navigation) return;

  var entries = Array.prototype.slice.call(list.querySelectorAll("[data-publication-entry]"));
  var pageNumbers = navigation.querySelector("[data-page-numbers]");
  var previous = navigation.querySelector("[data-page-prev]");
  var next = navigation.querySelector("[data-page-next]");
  var status = navigation.querySelector("[data-page-status]");
  var pageSize = Math.max(1, parseInt(list.getAttribute("data-page-size"), 10) || 6);
  var totalPages = Math.ceil(entries.length / pageSize);
  var currentPage = 1;

  list.addEventListener("click", function (event) {
    var toggle = event.target.closest("[data-bibtex-toggle]");
    if (!toggle) return;
    var panelId = toggle.getAttribute("aria-controls");
    var panel = document.getElementById(panelId);
    if (!panel) return;
    var shouldOpen = toggle.getAttribute("aria-expanded") !== "true";

    Array.prototype.forEach.call(list.querySelectorAll("[data-bibtex-toggle]"), function (otherToggle) {
      var otherPanel = document.getElementById(otherToggle.getAttribute("aria-controls"));
      var isCurrent = otherToggle === toggle;
      otherToggle.setAttribute("aria-expanded", isCurrent && shouldOpen ? "true" : "false");
      if (otherPanel) otherPanel.hidden = !(isCurrent && shouldOpen);
    });
  });

  if (totalPages <= 1) return;

  function render(page) {
    currentPage = Math.max(1, Math.min(totalPages, page));
    var first = (currentPage - 1) * pageSize;
    var last = first + pageSize;
    entries.forEach(function (entry, index) { entry.hidden = index < first || index >= last; });
    pageNumbers.textContent = "";
    for (var number = 1; number <= totalPages; number += 1) {
      var button = document.createElement("button");
      button.type = "button";
      button.className = "publication-pagination__number";
      button.textContent = String(number);
      button.setAttribute("data-page", String(number));
      button.setAttribute("aria-label", number + "페이지");
      if (number === currentPage) button.setAttribute("aria-current", "page");
      pageNumbers.appendChild(button);
    }
    previous.disabled = currentPage === 1;
    next.disabled = currentPage === totalPages;
    status.textContent = currentPage + " / " + totalPages;
  }

  navigation.hidden = false;
  previous.addEventListener("click", function () { if (currentPage > 1) render(currentPage - 1); });
  next.addEventListener("click", function () { if (currentPage < totalPages) render(currentPage + 1); });
  pageNumbers.addEventListener("click", function (event) {
    var button = event.target.closest("[data-page]");
    if (!button) return;
    render(parseInt(button.getAttribute("data-page"), 10));
    list.scrollIntoView({ behavior: "smooth", block: "start" });
  });
  render(1);
})();
