// src/scripts/main.ts
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

type SiteData = { sectors: { id: string; name: string; challenge: string; supply: string }[] };

const root = document.documentElement;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
const $ = <T extends Element = HTMLElement>(s: string, el: ParentNode = document) => el.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, el: ParentNode = document) => Array.from(el.querySelectorAll<T>(s));

let site: SiteData = { sectors: [] };
try {
  site = JSON.parse($('#site-data')?.textContent || '{}');
} catch {
  /* modals fall back to empty content */
}

let lenis: Lenis | null = null;

/* ---------- Button label roll (CSS does the motion) ---------- */
$$('.btn').forEach((btn) => {
  const label = btn.querySelector(':scope > span:not(.btn-dot)');
  const textNode = Array.from(btn.childNodes).find((n) => n.nodeType === 3 && n.textContent?.trim());
  const text = (label?.textContent ?? textNode?.textContent ?? '').trim();
  if (!text) return;
  const roll = document.createElement('span');
  roll.className = 'roll';
  roll.dataset.t = text;
  const inner = document.createElement('span');
  inner.className = 'roll-in';
  inner.textContent = text;
  roll.append(inner);
  if (label) label.replaceWith(roll);
  else if (textNode) textNode.replaceWith(roll);
});

/* ---------- Theme with circular reveal ---------- */
function setTheme(next: 'light' | 'dark') {
  root.dataset.theme = next;
  try {
    localStorage.setItem('theme', next);
  } catch {
    /* private mode */
  }
  window.dispatchEvent(new Event('themechange'));
}
$$('[data-theme-toggle]').forEach((btn) =>
  btn.addEventListener('click', (e) => {
    const next = root.dataset.theme === 'light' ? 'dark' : 'light';
    const doc = document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void>; finished: Promise<void> } };
    if (reduce || !doc.startViewTransition) return setTheme(next);
    const rect = btn.getBoundingClientRect();
    const mouse = e as MouseEvent;
    const x = mouse.clientX || rect.left + rect.width / 2;
    const y = mouse.clientY || rect.top + rect.height / 2;
    const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    root.classList.add('theme-vt');
    const vt = doc.startViewTransition(() => setTheme(next));
    vt.ready
      .then(() =>
        root.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
          { duration: 620, easing: 'cubic-bezier(0.23, 1, 0.32, 1)', pseudoElement: '::view-transition-new(root)' },
        ),
      )
      .catch(() => {});
    vt.finished.finally(() => root.classList.remove('theme-vt'));
  }),
);

/* ---------- Mobile menu ---------- */
const menu = $('#menu');
const menuBtn = $('[data-menu-toggle]');
function setMenu(open: boolean) {
  if (!menu || !menuBtn) return;
  menu.dataset.open = String(open);
  menu.toggleAttribute('inert', !open);
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  open ? lenis?.stop() : lenis?.start();
  root.style.overflow = open ? 'clip' : '';
}
menuBtn?.addEventListener('click', () => setMenu(menu?.dataset.open !== 'true'));
if (menu) $$('a', menu).forEach((a) => a.addEventListener('click', () => setMenu(false)));
addEventListener('keydown', (e) => e.key === 'Escape' && menu?.dataset.open === 'true' && setMenu(false));
matchMedia('(min-width: 1040px)').addEventListener('change', (e) => e.matches && setMenu(false));

/* ---------- Modals ---------- */
function openModal(name: string, trigger?: HTMLElement) {
  const dlg = $<HTMLDialogElement>(`#modal-${name}`);
  if (!dlg) return;

  if (name === 'sector' && trigger?.dataset.sector) {
    const s = site.sectors.find((x) => x.id === trigger.dataset.sector);
    if (s) {
      $('[data-sector-title]', dlg)!.textContent = s.name;
      $('[data-sector-challenge]', dlg)!.textContent = s.challenge;
      $('[data-sector-supply]', dlg)!.textContent = s.supply;
      $('[data-sector-icon]', dlg)!.innerHTML = trigger.querySelector('.sector-icon')?.innerHTML ?? '';
      $<HTMLAnchorElement>('[data-sector-link]', dlg)!.href = `/sectors/#${s.id}`;
    }
  }
  if (name === 'video') {
    const frame = $('[data-video-frame]', dlg)!;
    frame.textContent = '';
    const src = trigger?.dataset.video;
    if (src) {
      const v = document.createElement('video');
      v.src = src;
      v.controls = true;
      v.autoplay = true;
      v.playsInline = true;
      v.preload = 'auto';
      v.poster = trigger?.dataset.poster ?? '';
      frame.append(v);
    }
  }
  $$<HTMLDialogElement>('dialog.modal[open]').forEach((d) => d !== dlg && d.close());
  if (menu?.dataset.open === 'true') setMenu(false);
  dlg.showModal();
  lenis?.stop();
}

document.addEventListener('click', (e) => {
  const t = e.target as HTMLElement;
  const opener = t.closest<HTMLElement>('[data-modal-open]');
  if (opener) {
    e.preventDefault();
    openModal(opener.dataset.modalOpen!, opener);
    return;
  }
  if (t.closest('[data-modal-close]')) {
    t.closest<HTMLDialogElement>('dialog')?.close();
    return;
  }
  if (t instanceof HTMLDialogElement && t.classList.contains('modal')) t.close();

  const copy = t.closest<HTMLElement>('[data-copy]');
  if (copy) {
    const value = copy.dataset.copy!;
    const status = copy.closest('dialog, section, main')?.querySelector('[data-copy-status]') ?? $('[data-copy-status]');
    const done = () => {
      copy.classList.add('is-done');
      if (status) status.textContent = `Copied ${value}`;
      setTimeout(() => {
        copy.classList.remove('is-done');
        if (status) status.textContent = '';
      }, 1800);
    };
    navigator.clipboard?.writeText(value).then(done).catch(() => {
      if (status) status.textContent = value;
    });
  }
});
$$<HTMLDialogElement>('dialog.modal').forEach((d) =>
  d.addEventListener('close', () => {
    if (!$('dialog.modal[open]')) lenis?.start();
    if (d.id === 'modal-video') $('[data-video-frame]', d)!.textContent = '';
  }),
);

/* ---------- Product filter (products page) ---------- */
const filters = $$<HTMLButtonElement>('[data-filter]');
if (filters.length) {
  const cards = $$<HTMLElement>('.pgrid .pcard');
  const apply = (cat: string) => {
    filters.forEach((f) => f.setAttribute('aria-pressed', String(f.dataset.filter === cat)));
    cards.forEach((c) => {
      const show = cat === 'all' || c.dataset.category === cat;
      c.hidden = !show;
    });
    const n = cards.filter((c) => !c.hidden).length;
    const count = $('[data-count]');
    if (count) count.textContent = `${n} product${n === 1 ? '' : 's'}`;
    if (!reduce) gsap.fromTo(cards.filter((c) => !c.hidden), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.035, ease: 'power3.out', overwrite: true });
    history.replaceState(null, '', cat === 'all' ? location.pathname : `#${cat}`);
    ScrollTrigger.refresh();
  };
  filters.forEach((f) => f.addEventListener('click', () => apply(f.dataset.filter!)));
  const hash = location.hash.slice(1);
  if (hash && filters.some((f) => f.dataset.filter === hash)) apply(hash);
}

/* ---------- Word splitter for headings ---------- */
function splitWords(el: HTMLElement): HTMLElement[] {
  const spans: HTMLElement[] = [];
  const walk = (node: Node): Node => {
    if (node.nodeType === 3) {
      const frag = document.createDocumentFragment();
      (node.textContent ?? '').split(/(\s+)/).forEach((part) => {
        if (!part) return;
        if (/^\s+$/.test(part)) return frag.append(' ');
        const outer = document.createElement('span');
        outer.className = 'word';
        const inner = document.createElement('span');
        inner.textContent = part;
        outer.append(inner);
        spans.push(inner);
        frag.append(outer);
      });
      return frag;
    }
    const clone = (node as Element).cloneNode(false);
    node.childNodes.forEach((c) => clone.appendChild(walk(c)));
    return clone;
  };
  const label = el.textContent?.trim() ?? '';
  const out = Array.from(el.childNodes).map(walk);
  el.textContent = '';
  out.forEach((n) => el.append(n));
  el.setAttribute('aria-label', label);
  $$('.word', el).forEach((w) => w.setAttribute('aria-hidden', 'true'));
  return spans;
}

/* ---------- Everything below is motion ---------- */
function motion() {
  gsap.registerPlugin(ScrollTrigger);
  gsap.defaults({ ease: 'power4.out' });

  lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis!.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
  $$<HTMLAnchorElement>('a[href*="#"]').forEach((a) =>
    a.addEventListener('click', (e) => {
      const url = new URL(a.href, location.href);
      if (url.pathname !== location.pathname || !url.hash) return;
      const el = $(url.hash);
      if (el) {
        e.preventDefault();
        lenis!.scrollTo(el, { offset: -100, duration: 1.2 });
      }
    }),
  );

  // Scroll progress bar
  const bar = $('.progress i');
  if (bar) ScrollTrigger.create({ start: 0, end: 'max', onUpdate: (s) => gsap.set(bar, { scaleX: s.progress }) });

  // Hero entrance (home) and page hero headings
  const heroWords = $$('.hero .word > span');
  if (heroWords.length) {
    gsap
      .timeline({ delay: 0.1 })
      .from(heroWords, { yPercent: 115, duration: 1.15, stagger: 0.07 })
      .fromTo('.hero [data-hero-fade]', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.9, stagger: 0.12 }, '-=0.7');
  }
  $$('.page-hero h1').forEach((h) => {
    const w = splitWords(h);
    gsap.from(w, { yPercent: 115, duration: 1.1, stagger: 0.06, delay: 0.1 });
    gsap.fromTo('.page-hero .lede, .page-hero [data-hero-fade]', { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.9, stagger: 0.1, delay: 0.5 });
  });

  // Section headings reveal word by word
  $$('h2.display:not(.no-split)').forEach((h) => {
    if (h.closest('.hero, .page-hero')) return;
    const w = splitWords(h);
    gsap.from(w, { yPercent: 115, duration: 1, stagger: 0.05, scrollTrigger: { trigger: h, start: 'top 88%', once: true } });
  });

  // Generic reveals
  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 90%',
    once: true,
    onEnter: (els) => gsap.fromTo(els, { opacity: 0, y: 36 }, { opacity: 1, y: 0, duration: 0.95, stagger: 0.09 }),
  });

  // Image reveal with a clip wipe
  $$('[data-wipe]').forEach((el) =>
    gsap.fromTo(el, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } }),
  );

  // Statement: words light up as you scroll
  const sw = $$('.statement .sw');
  if (sw.length) {
    gsap.fromTo(sw, { opacity: 0.16 }, { opacity: 1, stagger: 0.12, ease: 'none', scrollTrigger: { trigger: '.statement', start: 'top 72%', end: 'bottom 62%', scrub: true } });
  }

  // Parallax layers
  $$('[data-parallax]').forEach((el) => {
    const amt = Number(el.dataset.parallax) || 8;
    gsap.fromTo(el, { yPercent: -amt }, { yPercent: amt, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  // Hero dissolves as you leave it
  if ($('.hero-inner')) {
    gsap.to('.hero-inner', { opacity: 0.15, y: -50, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom 20%', scrub: true } });
  }

  // Horizontal product reel (desktop). Phones keep a native swipe row.
  const reel = $('.reel');
  const track = $('.reel-track');
  if (reel && track) {
    const mm = gsap.matchMedia();
    mm.add('(min-width: 900px)', () => {
      reel.classList.add('is-pinned');
      const dist = () => Math.max(track.scrollWidth - window.innerWidth + 120, 0);
      gsap.to(track, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: reel, pin: true, scrub: 0.6, start: 'top top', end: () => `+=${dist()}`, invalidateOnRefresh: true } });
      return () => reel.classList.remove('is-pinned');
    });
  }

  // 3D key stage: layered parallax with scroll
  const stage = $('.key-stage');
  if (stage) {
    gsap.fromTo('.key-card', { rotateY: -22, rotateX: 8 }, { rotateY: 16, rotateX: -4, ease: 'none', scrollTrigger: { trigger: stage, start: 'top bottom', end: 'bottom top', scrub: 0.6 } });
    gsap.to('.key-float', { y: -14, duration: 2.6, repeat: -1, yoyo: true, ease: 'sine.inOut', stagger: 0.4 });
  }

  // Process: line draws as you scroll, steps light up
  const pLine = $('.process-line i');
  if (pLine) {
    gsap.fromTo(pLine, { scaleY: 0 }, { scaleY: 1, ease: 'none', transformOrigin: 'top', scrollTrigger: { trigger: '.process', start: 'top 70%', end: 'bottom 70%', scrub: true } });
    $$('.process-step').forEach((s) => ScrollTrigger.create({ trigger: s, start: 'top 68%', onEnter: () => s.classList.add('is-on'), onLeaveBack: () => s.classList.remove('is-on') }));
  }

  // Zenith loop: play only when visible
  $$<HTMLVideoElement>('video[data-loop]').forEach((v) => {
    new IntersectionObserver(([en]) => (en.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.25 }).observe(v);
  });

  // Marquees pause offscreen
  $$('.marquee').forEach((mq) => new IntersectionObserver(([en]) => mq.classList.toggle('is-paused', !en.isIntersecting)).observe(mq));

  // Sector index highlights the block in view
  const links = $$<HTMLAnchorElement>('.sector-index a');
  if (links.length) {
    $$('.sector-block').forEach((block) =>
      ScrollTrigger.create({
        trigger: block,
        start: 'top 45%',
        end: 'bottom 45%',
        onToggle: (self) => self.isActive && links.forEach((l) => (l.dataset.active = String(l.getAttribute('href') === `#${block.id}`))),
      }),
    );
  }

  /* ---- Pointer-only effects ---- */
  if (finePointer) {
    // Custom cursor
    const cur = document.createElement('div');
    cur.className = 'cursor';
    cur.innerHTML = '<span></span>';
    document.body.append(cur);
    const cx = gsap.quickTo(cur, 'x', { duration: 0.35, ease: 'power3.out' });
    const cy = gsap.quickTo(cur, 'y', { duration: 0.35, ease: 'power3.out' });
    const label = cur.firstElementChild as HTMLElement;
    addEventListener('pointermove', (e) => {
      cx(e.clientX);
      cy(e.clientY);
      cur.classList.add('is-on');
    }, { passive: true });
    document.addEventListener('pointerleave', () => cur.classList.remove('is-on'));
    document.addEventListener('pointerover', (e) => {
      const t = e.target as HTMLElement;
      const hit = t.closest<HTMLElement>('a, button, [data-cursor], .chip, select');
      cur.classList.toggle('is-link', !!hit);
      const txt = t.closest<HTMLElement>('[data-cursor]')?.dataset.cursor ?? '';
      label.textContent = txt;
      cur.classList.toggle('has-label', !!txt);
    });

    // Card spotlight
    $$('.spot').forEach((el) =>
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--mx', `${e.clientX - r.left}px`);
        el.style.setProperty('--my', `${e.clientY - r.top}px`);
      }),
    );

    // 3D tilt with glare
    $$<HTMLElement>('.tilt').forEach((el) => {
      const rx = gsap.quickTo(el, 'rotateX', { duration: 0.6, ease: 'power3.out' });
      const ry = gsap.quickTo(el, 'rotateY', { duration: 0.6, ease: 'power3.out' });
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        ry((px - 0.5) * 12);
        rx(-(py - 0.5) * 12);
        el.style.setProperty('--gx', `${px * 100}%`);
        el.style.setProperty('--gy', `${py * 100}%`);
      });
      el.addEventListener('pointerleave', () => {
        rx(0);
        ry(0);
      });
    });

    // Magnetic buttons via the independent `translate` property
    $$<HTMLElement>('.btn, .icon-btn').forEach((el) => {
      el.setAttribute('data-magnetic', '');
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        el.style.translate = `${(e.clientX - (r.left + r.width / 2)) * 0.16}px ${(e.clientY - (r.top + r.height / 2)) * 0.26}px`;
      });
      el.addEventListener('pointerleave', () => (el.style.translate = ''));
    });

    // Key card tilt from pointer
    const ks = $('.key-stage');
    const kc = $('.key-card');
    if (ks && kc) {
      const rx = gsap.quickTo(kc, 'rotateX', { duration: 0.8, ease: 'power3.out' });
      const ry = gsap.quickTo(kc, 'rotateY', { duration: 0.8, ease: 'power3.out' });
      ks.addEventListener('pointermove', (e) => {
        const r = ks.getBoundingClientRect();
        ry(((e.clientX - r.left) / r.width - 0.5) * 36);
        rx(-((e.clientY - r.top) / r.height - 0.5) * 24);
      });
    }

    // Hero pointer light
    const hero = $('.hero');
    if (hero) hero.addEventListener('pointermove', (e) => {
      const r = hero.getBoundingClientRect();
      hero.style.setProperty('--hx', `${e.clientX - r.left}px`);
      hero.style.setProperty('--hy', `${e.clientY - r.top}px`);
    });
  }
}

/* ---------- Boot ---------- */
try {
  if (!reduce) motion();
} catch (err) {
  console.error(err);
  root.classList.remove('js');
}

const canvas = $<HTMLCanvasElement>('#hero-canvas');
if (canvas) {
  const boot = () => import('./hero3d').then((m) => m.initHero3D(canvas)).catch((e) => console.warn('3D hero skipped', e));
  'requestIdleCallback' in window ? (window as any).requestIdleCallback(boot, { timeout: 1500 }) : setTimeout(boot, 600);
}
