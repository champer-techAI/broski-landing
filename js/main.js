(function () {
  const ca = "Coming soon";
  const copyBtn = document.getElementById("copyBtn");
  const caText = document.getElementById("caText");

  if (caText) {
    caText.textContent = ca;
  }

  if (!copyBtn) return;

  // CA not live yet — keep button disabled / non-copyable
  copyBtn.disabled = true;
  copyBtn.textContent = "Soon";
  copyBtn.title = "Contract address coming soon";
})();
