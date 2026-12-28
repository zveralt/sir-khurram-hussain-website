import { inView, scroll } from "framer-motion";

type Offset = NonNullable<NonNullable<Parameters<typeof scroll>[1]>["offset"]>;

/**
 * Reports how far `el` has scrolled, from 0 to 1, but only listens while it is near the screen.
 * A page can hold a dozen of these. Returns a function that stops it.
 */
export function scrollNear(el: Element, offset: Offset, onProgress: (p: number) => void) {
  return inView(
    el,
    () => {
      const detach = scroll(onProgress, { target: el, offset });
      return (entry) => {
        detach();
        // A fast flick can leave before the last report, so settle on the right end.
        onProgress(entry.boundingClientRect.top > 0 ? 0 : 1);
      };
    },
    { margin: "10% 0px 20% 0px" },
  );
}
