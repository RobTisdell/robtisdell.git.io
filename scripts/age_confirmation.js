const saved = JSON.parse(localStorage.getItem('ageConfirmedToken'));

if (!saved || Date.now() > saved.expiresAt) {
  fetch('./warning.html')
    .then((res) => res.text())
    .then((html) => {
      document.body.insertAdjacentHTML('beforeend', html);
      const gate = document.body.lastElementChild;

      document.body.style.overflow = 'hidden';
      for (const el of document.body.children) {
        if (el !== gate) el.inert = true;
      }

      gate.querySelector('#confirm').onclick = () => {
        localStorage.setItem(
          'ageConfirmedToken',
          JSON.stringify({
            token: crypto.randomUUID(),
            expiresAt: Date.now() + 180 * 86400000,
          })
        );
        document.body.style.overflow = '';
        for (const el of document.body.children) el.inert = false;
        gate.remove();
      };

      gate.querySelector('#deny').onclick = () => history.back();
    });
}