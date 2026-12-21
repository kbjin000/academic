(function () {
  "use strict";
  document.querySelectorAll(".share-icons").forEach(function (section) {
    var status = section.querySelector(".share-icons__status");
    var clearTimer;
    section.querySelectorAll("[data-copy-share-url]").forEach(function (button) {
      button.addEventListener("click", async function () {
        var url = button.getAttribute("data-copy-share-url");
        var network = button.getAttribute("data-share-network");
        window.clearTimeout(clearTimer);
        try {
          if (!navigator.clipboard || !navigator.clipboard.writeText) {
            throw new Error("Clipboard unavailable");
          }
          await navigator.clipboard.writeText(url);
          status.textContent = network + " 공유용 링크를 복사했습니다.";
        } catch (error) {
          window.prompt(network + "에 공유할 링크를 복사하세요.", url);
          status.textContent = "";
        }
        clearTimer = window.setTimeout(function () {
          status.textContent = "";
        }, 4000);
      });
    });
  });
})();
