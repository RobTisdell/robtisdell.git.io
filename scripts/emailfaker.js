(() => {
  // Store the address in pieces so it never sits intact in source code
  const user = "RobTisdell";
  const domain = "FitsLikeaGlove";
  const tld = "org";
  const placeholder = "fake email com";

  function buildAddress() {
    return `${user}\u0040${domain}\u002e${tld}`;
  }

  function replaceEmailPlaceholders(root = document) {
    const targets = root.querySelectorAll(".email-swap");
    const address = buildAddress();

    for (const el of targets) {
      if (el.textContent.trim().toLowerCase() !== placeholder) continue;

      const link = document.createElement("a");
      link.href = `mail\u0074o:${address}`;
      link.textContent = address;
      el.replaceChildren(link);
    }
  }

  replaceEmailPlaceholders();
})();