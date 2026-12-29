/** Phones, tablets and narrow windows get no animation at all. Keep in step with app/still.css. */
export const STILL_QUERY = '(max-width: 1023px), (pointer: coarse)';

export const isStill = () => window.matchMedia(STILL_QUERY).matches;

// The animation libraries are downloaded on desktop only; phones never use them.
// These are set before any `onDesktop` callback runs, so use them only inside one.
export let gsap: typeof import('gsap').gsap;
export let ScrollTrigger: typeof import('gsap/ScrollTrigger').ScrollTrigger;
export let Lenis: typeof import('lenis').default;

let loading: Promise<void> | undefined;
const loadLibs = () => (loading ??= Promise.all([import('gsap'), import('gsap/ScrollTrigger'), import('lenis')]).then(([g, s, l]) => {
  gsap = g.gsap;
  ScrollTrigger = s.ScrollTrigger;
  Lenis = l.default;
  gsap.registerPlugin(ScrollTrigger);
}));
if (typeof window !== 'undefined' && !isStill()) loadLibs().catch(() => {});

/** `onWide` for GSAP animations: waits for the libraries first. */
export function onDesktop(start: () => void | (() => void), still?: () => void) {
  return onWide(() => {
    let gone = false;
    let stop: void | (() => void);
    loadLibs().then(() => { if (!gone) stop = start(); }, () => {
      // Library did not download: show the page without animation.
      document.documentElement.classList.remove('js');
      document.body.classList.remove('is-loading');
      document.querySelector('.loader')?.setAttribute('style', 'display:none');
    });
    return () => { gone = true; stop?.(); };
  }, still);
}

/**
 * Runs `start` on desktop only and its returned cleanup when the window becomes a small screen;
 * `still` runs there instead. Returns the cleanup for useEffect.
 */
export function onWide(start: () => void | (() => void), still?: () => void) {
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
