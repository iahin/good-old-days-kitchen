/** Observe the current page or preview, leaving its content visible before setup.
 * @param {ParentNode} root
 */
export function observeReveals(root) {
  if (typeof IntersectionObserver === "undefined") return;

  const observer = new IntersectionObserver(entries => {
    const groups = new Map();
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const node = entry.target;
      const siblings = groups.get(node.parentElement) || 0;
      node.style.setProperty("--arrival-delay", Math.min(siblings, 3) * 85 + "ms");
      node.dataset.arrival = "entered";
      groups.set(node.parentElement, siblings + 1);
      observer.unobserve(node);
    }
  });

  const elements = root.querySelectorAll("[data-reveal], [data-reveal-group] > *");
  for (const element of elements) {
    if (element.dataset.arrival === "entered") continue;
    element.dataset.arrival = "waiting";
    observer.observe(element);
  }
  return () => {
    observer.disconnect();
    for (const element of elements) {
      if (element.dataset.arrival === "waiting") delete element.dataset.arrival;
    }
  };
}
