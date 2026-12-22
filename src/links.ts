// The landing page and the playground are two websites on two origins. Pages build their links from these bases: the
// base of this site is empty, so its links work on localhost and in Vercel previews.
import { getLang } from "./i18n";

export const WEBSITE = "https://briojs.gregorium.com";
export const PLAYGROUND = "";
export const GITHUB_URL = "https://github.com/brio-js/brio-js";
export const NPM_URL = "https://www.npmjs.com/package/@brio-js/core";

const OTHER_SITE = new URL(WEBSITE).origin;

/** The language choice is stored per origin, so a link to the other site carries it as `?lang=`. */
export function carryLanguage(): void {
    const update = (event: Event) => {
        const link = event.target instanceof Element ? event.target.closest("a") : null;
        if (!link || link.origin !== OTHER_SITE) return;
        const url = new URL(link.href);
        url.searchParams.set("lang", getLang());
        link.href = url.href;
    };
    document.addEventListener("click", update, true);
    document.addEventListener("auxclick", update, true);
}
