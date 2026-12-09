// Also loaded as a classic script by the standalone, file-compatible preview.
function createLanguageTransition() {
  let sequence = 0;
  let target = null;
  let animations = [];

  function visibleRegions() {
    return Array.from(document.querySelectorAll("[data-language-content]")).filter(element => {
      const rect = element.getBoundingClientRect();
      return rect.width > 0 && rect.height > 0 && rect.top < innerHeight && rect.bottom > 0;
    });
  }

  function cancelAnimations() {
    for (const animation of animations) animation.cancel();
    animations = [];
  }

  /**
   * @param {string} next
   * @param {string} current
   * @param {() => void} commit
   */
  return async function changeLanguage(next, current, commit) {
    if (next === (target ?? current)) return;
    const request = ++sequence;
    target = next;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (document.hidden || reduced.matches || !Element.prototype.animate) {
      cancelAnimations();
      commit();
      target = null;
      return;
    }

    const outgoing = visibleRegions().map(element => ({
      element,
      opacity: getComputedStyle(element).opacity,
    }));
    cancelAnimations();
    animations = outgoing.map(({ element, opacity }) => element.animate(
      [{ opacity }, { opacity: 0 }],
      { duration: 135, easing: "ease-in", fill: "forwards" },
    ));
    await Promise.allSettled(animations.map(animation => animation.finished));
    if (request !== sequence) return;

    commit();
    cancelAnimations();
    if (!reduced.matches) {
      animations = visibleRegions().map(element => element.animate(
        [{ opacity: 0, translate: "0 5px" }, { opacity: 1, translate: "0 0" }],
        { duration: 300, easing: "cubic-bezier(.2,.75,.25,1)" },
      ));
      await Promise.allSettled(animations.map(animation => animation.finished));
    }
    if (request === sequence) {
      animations = [];
      target = null;
    }
  };
}

if (typeof module !== "undefined") module.exports = { createLanguageTransition };
