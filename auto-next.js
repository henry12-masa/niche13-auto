
(function () {
  let lastAutoMove = 0;

  function findNextButton() {
    return document.getElementById("nextBtn") ||
      document.getElementById("next-button") ||
      document.querySelector(".next-btn") ||
      document.querySelector(".nextButton") ||
      Array.from(document.querySelectorAll("button")).find(btn =>
        /次|次へ|Next|NEXT/.test(btn.textContent || "")
      );
  }

  function scheduleAutoNext() {
    const now = Date.now();
    if (now - lastAutoMove < 800) return;
    lastAutoMove = now;

    setTimeout(function () {
      const finishWords = /結果|終了|スコア|正答率/;
      if (finishWords.test(document.body.innerText || "")) return;

      const btn = findNextButton();
      if (btn && !btn.disabled && btn.offsetParent !== null) {
        btn.click();
      }
    }, 1100);
  }

  document.addEventListener("click", function (e) {
    const target = e.target;
    if (!target) return;
    if (target.matches("button, .choice, .answer, .option, .choiceBtn") ||
        target.closest(".choice, .answer, .option, .choices")) {
      scheduleAutoNext();
    }
  }, true);
})();
