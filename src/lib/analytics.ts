declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Událost do Google Analytics. Bez souhlasu s cookies se gtag nenačte,
 * takže se nic neodešle.
 */
export function track(event: string, params: Record<string, string> = {}) {
  window.gtag?.("event", event, params);
}

/**
 * Kliknutí na telefon a e-mail kdekoli na webu (hlavička, karty týmu, vizitky…).
 * Jeden posluchač na dokumentu, ať se nemusí upravovat každý odkaz zvlášť.
 * Vrací funkci, která posluchač zase odebere.
 */
export function trackContactClicks() {
  function onClick(e: MouseEvent) {
    const link = (e.target as Element | null)?.closest?.("a[href]");
    if (!link) return;
    const href = link.getAttribute("href") ?? "";
    const params = { page_path: location.pathname };
    if (href.startsWith("tel:")) {
      track("click_phone", { ...params, phone: href.slice(4) });
    } else if (href.startsWith("mailto:")) {
      track("click_email", { ...params, email: href.slice(7).split("?")[0] });
    }
  }
  document.addEventListener("click", onClick, { capture: true });
  return () => document.removeEventListener("click", onClick, { capture: true });
}
