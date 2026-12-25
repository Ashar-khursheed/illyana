/** Phones, tablets and narrow windows get no animation at all. Keep in step with app/still.css. */
export const STILL_QUERY = '(max-width: 1023px), (pointer: coarse)';

export const isStill = () => window.matchMedia(STILL_QUERY).matches;

/**
 * Runs `start` on desktop only and its returned cleanup when the window becomes a small screen;
 * `still` runs there instead. Returns the cleanup for useEffect.
 */
export function onDesktop(start: () => void | (() => void), still?: () => void) {
  const mq = window.matchMedia(STILL_QUERY);
  let stop: void | (() => void);
  const run = () => {
    stop?.();
    stop = undefined;
    if (mq.matches) still?.();
    else stop = start();
  };
  run();
  mq.addEventListener('change', run);
  return () => { mq.removeEventListener('change', run); stop?.(); };
}
