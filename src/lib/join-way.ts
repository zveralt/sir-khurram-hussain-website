export type JoinWay = "campus" | "online";

const EVENT = "join-way-selected";

/** The home page switch tells the booking form how the visitor wants to join. */
export function selectJoinWay(way: JoinWay) {
  window.dispatchEvent(new CustomEvent<JoinWay>(EVENT, { detail: way }));
}

export function onJoinWay(listener: (way: JoinWay) => void) {
  const handle = (e: Event) => listener((e as CustomEvent<JoinWay>).detail);
  window.addEventListener(EVENT, handle);
  return () => window.removeEventListener(EVENT, handle);
}
