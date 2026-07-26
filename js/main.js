(function () {
  const ca = "0x069E09d7b1c1A5266628551593A847c8023e9A3f";
  const copyBtn = document.getElementById("copyBtn");
  const caText = document.getElementById("caText");

  if (caText) {
    caText.textContent = ca;
  }

  if (!copyBtn) return;

  // No real address yet — disable copy
  const hasRealCa = ca && ca !== "COMING SOON" && ca.trim().length > 0;

  if (!hasRealCa) {
    copyBtn.disabled = true;
    copyBtn.textContent = "Soon";
    copyBtn.title = "CA not set yet";
    return;
  }

  copyBtn.disabled = false;
  copyBtn.textContent = "Copy";
  copyBtn.title = "Copy contract address";

  copyBtn.addEventListener("click", async function () {
    try {
      await navigator.clipboard.writeText(ca);
      copyBtn.textContent = "Copied!";
      setTimeout(function () {
        copyBtn.textContent = "Copy";
      }, 1600);
    } catch (err) {
      // Fallback for older browsers / non-HTTPS
      const range = document.createRange();
      range.selectNodeContents(caText);
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      try {
        document.execCommand("copy");
        copyBtn.textContent = "Copied!";
        setTimeout(function () {
          copyBtn.textContent = "Copy";
        }, 1600);
      } catch (e) {
        copyBtn.textContent = "Failed";
      }
      sel.removeAllRanges();
    }
  });
})();
