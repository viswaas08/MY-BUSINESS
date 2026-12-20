/**
 * Linea scroll-driven scene measurements, smooth wheel scrolling, and animation realignment.
 * Mirrors the template's kit.js + scenes.js with clean React lifecycle cleanup.
 */
export function initLineaMotion(): () => void {
  const live = document.documentElement.hasAttribute('data-8b-live');
  if (!live) return () => {};

  const measures = new Set<() => void>();
  let queued = false;

  const box = (element: Element) => {
    if (!(element instanceof HTMLElement)) {
      const r = element.getBoundingClientRect();
      return { x: r.left + scrollX, y: r.top + scrollY, w: r.width, h: r.height };
    }
    let x = 0;
    let y = 0;
    let node: HTMLElement | null = element;
    while (node) {
      x += node.offsetLeft;
      y += node.offsetTop;
      node = node.offsetParent as HTMLElement | null;
    }
    return { x, y, w: element.offsetWidth, h: element.offsetHeight };
  };

  const setVars = (element: HTMLElement, vars: Record<string, string | number>) => {
    for (const [name, value] of Object.entries(vars)) {
      element.style.setProperty(name, String(value));
    }
  };

  const realign = () => {
    document.getAnimations().forEach((animation) => {
      if (animation.timeline && animation.timeline !== document.timeline && animation.playState === 'running') {
        animation.pause();
        animation.play();
      }
    });
  };

  const runMeasure = (fn: () => void) => {
    try {
      fn();
    } catch {
      // Section may not be mounted on this route
    }
  };

  const remeasure = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      measures.forEach(runMeasure);
      realign();
    });
  };

  // 1. Number list items (--i, --n) and listen wave bars (--listen-k)
  const measureListen = () => {
    const listen = document.getElementById('listen');
    if (!listen) return;
    const rows = Array.from(listen.querySelectorAll<HTMLElement>('.listen__rows > div'));
    rows.forEach((row, index) => setVars(row, { '--i': index, '--n': rows.length }));
    listen.querySelectorAll<HTMLElement>('.listen__wave > i').forEach((bar, index) => {
      setVars(bar, { '--listen-k': index });
    });
  };
  measures.add(measureListen);

  // 2. Measure Calls list range (--calls-top, --calls-span) and item indices
  const measureCalls = () => {
    const calls = document.getElementById('calls');
    const list = calls?.querySelector<HTMLElement>('.calls__list');
    if (!calls || !list || !list.children.length) return;
    const items = Array.from(list.children) as HTMLElement[];
    items.forEach((item, index) => setVars(item, { '--i': index, '--n': items.length }));
    const first = items[0];
    const last = items[items.length - 1];
    const at = box(list);
    const top = box(first);
    const end = box(last);
    setVars(calls, {
      '--calls-top': `${top.y - at.y}px`,
      '--calls-span': `${end.y + end.h - top.y}px`,
    });
  };
  measures.add(measureCalls);

  // 3. Measure Setup sticky stacking cards (--setup-from, --setup-to)
  const measureSetup = () => {
    const steps = document.getElementById('setup')?.querySelector<HTMLElement>('.setup__steps');
    if (!steps || steps.children.length < 2) return;
    const cards = Array.from(steps.children) as HTMLElement[];
    const gap = parseFloat(getComputedStyle(steps).rowGap) || 0;
    let natural = 0;
    cards.slice(0, -1).forEach((card, index) => {
      natural += card.offsetHeight + gap;
      const stuck = parseFloat(getComputedStyle(cards[index + 1]).top) || 0;
      setVars(card, {
        '--setup-from': `${natural}px`,
        '--setup-to': `${natural - stuck}px`,
      });
    });
  };
  measures.add(measureSetup);

  // Run initial measurements
  measures.forEach(runMeasure);
  requestAnimationFrame(realign);

  const resizeObserver = new ResizeObserver(remeasure);
  resizeObserver.observe(document.body);
  window.addEventListener('load', remeasure);
  document.fonts?.ready.then(remeasure);

  // 4. Smooth wheel scrolling on fine pointers
  let wheelCleanup: (() => void) | undefined;
  if (matchMedia('(pointer: fine)').matches) {
    let target = scrollY;
    let current = scrollY;
    let last = 0;
    let running = false;
    let rafId = 0;

    const isInnerScrollable = (node: EventTarget | null, dy: number) => {
      for (
        let el = node as HTMLElement | null;
        el && el !== document.body && el !== document.documentElement;
        el = el.parentElement
      ) {
        if (!/(auto|scroll)/.test(getComputedStyle(el).overflowY) || el.scrollHeight <= el.clientHeight) {
          continue;
        }
        if (dy > 0 ? el.scrollTop + el.clientHeight < el.scrollHeight - 1 : el.scrollTop > 0) {
          return true;
        }
      }
      return false;
    };

    const step = (now: number) => {
      current += (target - current) * (1 - Math.exp(-5.3 * Math.min(0.05, (now - last) / 1000)));
      last = now;
      if (Math.abs(target - current) < 0.5) current = target;
      scrollTo({ top: current, behavior: 'instant' as ScrollBehavior });
      if (current !== target) {
        rafId = requestAnimationFrame(step);
      } else {
        running = false;
      }
    };

    const onWheel = (event: WheelEvent) => {
      if (
        event.ctrlKey ||
        Math.abs(event.deltaX) > Math.abs(event.deltaY) ||
        isInnerScrollable(event.target, event.deltaY)
      ) {
        return;
      }
      event.preventDefault();
      if (!running) {
        target = scrollY;
        current = scrollY;
      }
      const unit = event.deltaMode === 1 ? 40 : event.deltaMode === 2 ? innerHeight : 1;
      target = Math.max(
        0,
        Math.min(document.documentElement.scrollHeight - innerHeight, target + event.deltaY * unit * 0.95)
      );
      if (!running) {
        running = true;
        last = performance.now();
        rafId = requestAnimationFrame(step);
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    wheelCleanup = () => {
      window.removeEventListener('wheel', onWheel);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }

  return () => {
    resizeObserver.disconnect();
    window.removeEventListener('load', remeasure);
    wheelCleanup?.();
  };
}
