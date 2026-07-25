(function () {
  const ca = "0x91dB2D817bBcBe96c1E8628b1136f5E76B9e173c";
  const copyBtn = document.getElementById("copyBtn");
  const caText = document.getElementById("caText");

  if (caText) {
    caText.textContent = ca;
  }

  if (!copyBtn) return;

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
