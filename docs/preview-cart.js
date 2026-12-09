(() => {
  const controls = [...document.querySelectorAll(".quantity-control[data-index]")];
  const quantities = controls.map(() => 0);
  const dialog = document.getElementById("preview-order");
  const trigger = document.getElementById("view-preview-order");

  function render() {
    const t = window.previewLocales[document.documentElement.lang];
    const rows = [];
    for (const control of controls) {
      const index = Number(control.dataset.index);
      const count = quantities[index];
      const name = t[`dishes.items.${index}.name`];
      const minus = control.querySelector('[data-change="-1"]');
      const plus = control.querySelector('[data-change="1"]');
      control.dataset.expanded = String(count > 0);
      control.querySelector(".quantity-details").inert = count === 0;
      control.querySelector(".quantity-details span").textContent = String(count);
      minus.disabled = count === 0;
      minus.setAttribute("aria-label", t["cart.remove"].replace("{dish}", () => name));
      plus.setAttribute("aria-label", t["cart.add"].replace("{dish}", () => name));
      if (count > 0) {
        const row = document.createElement("li");
        row.textContent = count + " × " + name;
        rows.push(row);
      }
    }
    trigger.querySelector("[data-order-count]").textContent = quantities.reduce((sum, count) => sum + count, 0);
    dialog.querySelector("[data-order-items]").replaceChildren(...rows);
    dialog.querySelector('[data-i18n="cart.empty"]').hidden = rows.length > 0;
  }

  for (const control of controls) {
    control.addEventListener("click", event => {
      const button = event.target.closest("button[data-change]");
      if (!button) return;
      const index = Number(control.dataset.index);
      quantities[index] = Math.max(0, quantities[index] + Number(button.dataset.change));
      if (quantities[index] === 0) control.querySelector('[data-change="1"]').focus({ preventScroll: true });
      render();
    });
  }
  trigger.addEventListener("click", () => dialog.showModal());
  document.addEventListener("preview-language-change", render);
  render();
})();
