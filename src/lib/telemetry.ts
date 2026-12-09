// Borough in the browser: page views, errors and fetches, plus the events defined in
// .borough/telemetry/events.proto. Layout.astro starts it on every page of the production build.
import { start } from "@boroughjs/web/telemetry";
import { site } from "@/lib/site";
import { track } from "@/telemetry/track";

const canonicalHost = new URL(site.url).hostname;
/** Hosts that serve this site, so a link between them is not outbound. */
const ownHosts = new Set([canonicalHost, `www.${canonicalHost}`]);

const linkTarget = (event: MouseEvent): URL | undefined => {
  const link = event.target instanceof Element ? event.target.closest("a[href]") : null;
  return link instanceof HTMLAnchorElement ? new URL(link.href) : undefined;
};

/** Records a contact or outbound link as it is followed, by a click or a middle click. */
const trackLink = (event: MouseEvent): void => {
  if (event.type === "auxclick" && event.button !== 1) {
    return;
  }
  const url = linkTarget(event);
  if (!url) {
    return;
  }
  if (url.protocol === "mailto:") {
    track.contactClicked("email");
  } else if (`${url.origin}${url.pathname}` === site.bookingURL) {
    track.contactClicked("booking");
  } else if (
    (url.protocol === "https:" || url.protocol === "http:") &&
    url.hostname !== location.hostname &&
    !ownHosts.has(url.hostname)
  ) {
    track.outboundLinkClicked(url.hostname);
  }
};

export const startTelemetry = (): void => {
  start({ app: "jxd/web", commit: import.meta.env.BOROUGH_COMMIT });
  document.addEventListener("click", trackLink);
  document.addEventListener("auxclick", trackLink);
};
