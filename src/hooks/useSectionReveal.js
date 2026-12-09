import { useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useMotion } from '../app/providers/MotionProvider';

gsap.registerPlugin(ScrollTrigger);

/**
 * Shared reveal language for the PageKit-based modules (careers, collaborations,
 * contact, industries, products, system).
 *
 * It mirrors the timings used by the Home / About animation system:
 * - `useRevealBatch`  -> 1.1s, 0.08 stagger, power3.out, once, top 88%
 * - `cardReveal`      -> 1.0s, 0.09 stagger, power3.out, once, top 90%
 * - hero intro        -> 1.2s, 0.08 stagger, power3.out
 *
 * Everything is scoped to the component that owns the ref, so a component can
 * be dropped anywhere without affecting the rest of the page. Animations only
 * use opacity / transform / clip-path (no layout shifts), run once, and are
 * completely skipped when `prefers-reduced-motion` is set.
 */

const EASE = 'power3.out';
const DURATION = 1.1;
const STAGGER = 0.08;
const START = 'top 88%';

function reveal(list, options = {}) {
  const els = [...list].filter(Boolean);
  if (!els.length) return;

  const { y = 40, duration = DURATION, stagger = STAGGER, start = START, delay = 0 } = options;

  // Disable any CSS transition while GSAP owns the transform; it is restored
  // once the entrance finishes so hover transitions keep working.
  gsap.set(els, { opacity: 0, y, transition: 'none' });

  ScrollTrigger.batch(els, {
    start,
    once: true,
    onEnter: (batch) => {
      gsap.to(batch, {
        opacity: 1,
        y: 0,
        duration,
        stagger,
        delay,
        ease: EASE,
        overwrite: true,
        onComplete: () => gsap.set(batch, { clearProps: 'transform,transition' }),
      });
    },
  });
}

function revealForm(form) {
  const children = [...form.children].filter(
    (child) =>
      child.classList.contains('tanvox-pg-field') ||
      child.classList.contains('tanvox-pg-form-row') ||
      child.classList.contains('tanvox-pg-progress') ||
      child.classList.contains('tanvox-pg-step-label') ||
      child.classList.contains('tanvox-pg-form-nav')
  );
  if (!children.length) return;

  reveal(children, { y: 22, duration: 0.9, stagger: 0.06, start: 'top 90%' });
}

function revealMedia(media) {
  gsap.set(media, { clipPath: 'inset(0% 0% 100% 0% round 18px)' });
  ScrollTrigger.create({
    trigger: media,
    start: 'top 92%',
    once: true,
    onEnter: () => {
      gsap.to(media, {
        clipPath: 'inset(0% 0% 0% 0% round 18px)',
        duration: 1.2,
        ease: 'power4.inOut',
        overwrite: true,
      });
    },
  });
}

function revealCta(cta) {
  const text = [...cta.querySelectorAll('.tanvox-pg-h2, .tanvox-pg-lead')];
  const actions = cta.querySelector('.tanvox-pg-actions');
  const group = [...text, actions].filter(Boolean);
  if (!group.length) return;

  gsap.set(group, { opacity: 0, y: 28 });
  ScrollTrigger.create({
    trigger: cta,
    start: 'top 88%',
    once: true,
    onEnter: () => {
      const tl = gsap.timeline({
        onComplete: () => gsap.set(group, { clearProps: 'transform' }),
      });
      if (text.length) {
        tl.to(text, { opacity: 1, y: 0, duration: 1.1, stagger: 0.1, ease: EASE });
      }
      if (actions) {
        tl.to(actions, { opacity: 1, y: 0, duration: 1, ease: EASE }, text.length ? '-=0.55' : 0);
      }
    },
  });
}

export function useSectionReveal(ref) {
  const { motion } = useMotion();

  useLayoutEffect(() => {
    const el = ref.current;
    if (!motion || !el) return undefined;

    const ctx = gsap.context(() => {
      // Section heading block (eyebrow, title, lead)
      reveal(el.querySelectorAll('.tanvox-pg-head .tanvox-pg-eyebrow, .tanvox-pg-head .tanvox-pg-h2, .tanvox-pg-head .tanvox-pg-lead'), {
        y: 40,
        duration: 1.1,
        stagger: 0.08,
      });

      // Cards / grids — mirrors `cardReveal`
      reveal(el.querySelectorAll('.tanvox-pg-card'), {
        y: 48,
        duration: 1,
        stagger: 0.09,
        start: 'top 90%',
      });

      // Chips
      reveal(el.querySelectorAll('.tanvox-pg-chips li'), {
        y: 20,
        duration: 0.85,
        stagger: 0.055,
        start: 'top 90%',
      });

      // Lists
      reveal(el.querySelectorAll('.tanvox-pg-list li'), {
        y: 26,
        duration: 0.95,
        stagger: 0.06,
      });

      // Numbered steps
      reveal(el.querySelectorAll('.tanvox-pg-steps li'), {
        y: 32,
        duration: 1,
        stagger: 0.08,
      });

      // Role rows / definition rows
      reveal(el.querySelectorAll('.tanvox-pg-role'), {
        y: 28,
        duration: 0.95,
        stagger: 0.07,
      });
      reveal(el.querySelectorAll('.tanvox-pg-details > div'), {
        y: 24,
        duration: 0.9,
        stagger: 0.07,
      });

      // Section-level action rows, standalone leads and links
      reveal(
        el.querySelectorAll(
          '.tanvox-pg-section > .tanvox-pg-container > .tanvox-pg-actions, .tanvox-pg-section > .tanvox-pg-container > .tanvox-pg-card-link, .tanvox-pg-section > .tanvox-pg-container > .tanvox-pg-lead'
        ),
        { y: 24, duration: 0.95, stagger: 0.08 }
      );

      // Forms
      el.querySelectorAll('.tanvox-pg-form').forEach(revealForm);

      // Media
      el.querySelectorAll('.tanvox-pg-map').forEach(revealMedia);

      // CTA bands
      el.querySelectorAll('.tanvox-pg-cta').forEach(revealCta);
    }, ref);

    return () => ctx.revert();
  }, [motion, ref]);
}
