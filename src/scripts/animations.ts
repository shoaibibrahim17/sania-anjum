import gsap, { type TweenVars } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

type MotionConditions = {
  reduced: boolean;
  desktop: boolean;
  mobile: boolean;
};

const revealTargets = [
  '.hero__line-inner',
  '.hero__availability-item',
  '.hero__bio',
  '.hero__actions',
  '.hero__focus',
  '.research__divider',
  '[data-research-study]',
  '.capabilities__divider',
  '[data-capabilities-panel]',
  '[data-capability-row]',
  '.education__divider',
  '[data-education-panel]',
  '[data-education-training-row]',
  '.about__divider',
  '[data-about-narrative]',
  '[data-about-principle]',
  '[data-about-card]',
  '[data-about-track]',
  '.contact__divider',
  '[data-contact-card]',
  '[data-contact-row]',
].join(',');

function animateEach(selector: string, start = 'top 84%'): void {
  gsap.utils.toArray<HTMLElement>(selector).forEach((target) => {
    gsap.fromTo(
      target,
      { y: 16, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.66,
        ease: 'power2.out',
        force3D: true,
        scrollTrigger: {
          trigger: target,
          start,
          once: true,
        },
      },
    );
  });
}

function animateGroup(
  selector: string,
  triggerSelector: string,
  start = 'top 82%',
  stagger = 0.08,
): void {
  const targets = gsap.utils.toArray<HTMLElement>(selector);
  const trigger = document.querySelector<HTMLElement>(triggerSelector);

  if (!targets.length || !trigger) {
    return;
  }

  gsap.fromTo(
    targets,
    { y: 10, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 0.56,
      stagger,
      ease: 'power2.out',
      force3D: true,
      scrollTrigger: {
        trigger,
        start,
        once: true,
      },
    },
  );
}

function animateDivider(selector: string, triggerSelector: string): void {
  const divider = document.querySelector<HTMLElement>(selector);
  const trigger = document.querySelector<HTMLElement>(triggerSelector);

  if (!divider || !trigger) {
    return;
  }

  gsap.fromTo(
    divider,
    { scaleX: 0 },
    {
      scaleX: 1,
      duration: 0.8,
      ease: 'power2.out',
      force3D: true,
      scrollTrigger: {
        trigger,
        start: 'top 90%',
        once: true,
      },
    },
  );
}

function revealImage(target: HTMLElement): void {
  const opacity = Number.parseFloat(window.getComputedStyle(target).opacity);

  gsap.fromTo(
    target,
    { opacity: 0 },
    {
      opacity: Number.isFinite(opacity) ? opacity : 1,
      duration: 0.9,
      ease: 'power3.out',
      force3D: true,
      scrollTrigger: {
        trigger: target,
        start: 'top 88%',
        once: true,
      },
    },
  );
}

function animateImageEntrance(target: HTMLElement, fromScale: number, duration: number): void {
  const settings: TweenVars = {
    scale: 1,
    duration,
    ease: 'power3.out',
    force3D: true,
  };

  if (target.dataset.motionEnter === 'hero-portrait') {
    gsap.fromTo(target, { scale: fromScale }, settings);
    return;
  }

  gsap.fromTo(target, { scale: fromScale }, {
    ...settings,
    scrollTrigger: {
      trigger: target,
      start: 'top 88%',
      once: true,
    },
  });
}

function addIdleMotion(
  target: HTMLElement | null,
  from: TweenVars,
  to: TweenVars,
  duration: number,
): void {
  if (!target) {
    return;
  }

  const tween = gsap.fromTo(
    target,
    { ...from, force3D: true },
    {
      ...to,
      duration,
      ease: 'sine.inOut',
      repeat: -1,
      yoyo: true,
      paused: true,
      force3D: true,
    },
  );
  const visibility = ScrollTrigger.create({
    trigger: target,
    start: 'top bottom',
    end: 'bottom top',
    onToggle: (self) => tween.paused(!self.isActive),
  });

  tween.paused(!visibility.isActive);
}

function addScrollMotion(
  target: HTMLElement | null,
  trigger: string,
  from: TweenVars,
  to: TweenVars,
  scrub: number,
): void {
  if (!target) {
    return;
  }

  gsap.fromTo(
    target,
    { ...from, force3D: true },
    {
      ...to,
      ease: 'none',
      force3D: true,
      scrollTrigger: {
        trigger,
        start: 'top bottom',
        end: 'bottom top',
        scrub,
      },
    },
  );
}

function addTranslationTilt(
  surface: HTMLElement | null,
  target: HTMLElement | null,
  maxX: number,
  maxY: number,
): (() => void) | null {
  if (!surface || !target) {
    return null;
  }

  const quickX = gsap.quickTo(target, 'x', {
    duration: 0.9,
    ease: 'power3.out',
    force3D: true,
  });
  const quickY = gsap.quickTo(target, 'y', {
    duration: 0.9,
    ease: 'power3.out',
    force3D: true,
  });
  const move = (event: PointerEvent) => {
    const bounds = surface.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width) * 2 - 1;
    const y = ((event.clientY - bounds.top) / bounds.height) * 2 - 1;
    quickX(x * maxX);
    quickY(y * maxY);
  };
  const reset = () => {
    quickX(0);
    quickY(0);
  };

  surface.addEventListener('pointermove', move, { passive: true });
  surface.addEventListener('pointerleave', reset, { passive: true });

  return () => {
    surface.removeEventListener('pointermove', move);
    surface.removeEventListener('pointerleave', reset);
    reset();
  };
}

function addRotationTilt(
  surface: HTMLElement | null,
  target: HTMLElement | null,
  maxAngle: number,
): (() => void) | null {
  if (!surface || !target) {
    return null;
  }

  const quickX = gsap.quickTo(target, 'rotationX', {
    duration: 0.9,
    ease: 'power3.out',
    force3D: true,
  });
  const quickY = gsap.quickTo(target, 'rotationY', {
    duration: 0.9,
    ease: 'power3.out',
    force3D: true,
  });
  const move = (event: PointerEvent) => {
    const bounds = surface.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width) * 2 - 1;
    const y = ((event.clientY - bounds.top) / bounds.height) * 2 - 1;
    quickX(-y * maxAngle);
    quickY(x * maxAngle);
  };
  const reset = () => {
    quickX(0);
    quickY(0);
  };

  surface.addEventListener('pointermove', move, { passive: true });
  surface.addEventListener('pointerleave', reset, { passive: true });

  return () => {
    surface.removeEventListener('pointermove', move);
    surface.removeEventListener('pointerleave', reset);
    reset();
  };
}

function initializeAnimations(): void {
  const media = gsap.matchMedia();

  media.add(
    {
      reduced: '(prefers-reduced-motion: reduce)',
      desktop: '(min-width: 768px) and (prefers-reduced-motion: no-preference)',
      mobile: '(max-width: 767px) and (prefers-reduced-motion: no-preference)',
    },
    (context) => {
      const conditions = context.conditions as MotionConditions | undefined;
      const scrollTargets = gsap.utils.toArray<HTMLElement>('[data-motion-scroll]');
      const idleTargets = gsap.utils.toArray<HTMLElement>('[data-motion-idle]');
      const enterTargets = gsap.utils.toArray<HTMLElement>('[data-motion-enter]');
      const pointerTargets = gsap.utils.toArray<HTMLElement>('[data-motion-pointer]');
      const imageMotionTargets = [
        ...scrollTargets,
        ...idleTargets,
        ...enterTargets,
        ...pointerTargets,
      ];

      if (conditions?.reduced) {
        gsap.set(gsap.utils.toArray<HTMLElement>(revealTargets), {
          y: 0,
          opacity: 1,
          clearProps: 'transform',
        });
        gsap.set(imageMotionTargets, {
          clearProps: 'transform,opacity,willChange',
        });
        return;
      }

      const lenis = new Lenis({ autoRaf: false });
      const unsubscribeLenisScroll = lenis.on('scroll', () => ScrollTrigger.update());
      const tickLenis = (time: number) => lenis.raf(time * 1000);
      const anchorListeners: Array<{
        link: HTMLAnchorElement;
        handler: (event: MouseEvent) => void;
      }> = [];
      const pointerCleanups: Array<() => void> = [];

      gsap.ticker.add(tickLenis);
      gsap.ticker.lagSmoothing(0);
      gsap.set(imageMotionTargets, { willChange: 'transform', force3D: true });

      document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((link) => {
        const href = link.getAttribute('href');
        const target = href?.length ? document.getElementById(href.slice(1)) : null;

        if (!href || !target) {
          return;
        }

        const handler = (event: MouseEvent) => {
          if (
            event.defaultPrevented ||
            event.button !== 0 ||
            event.metaKey ||
            event.ctrlKey ||
            event.shiftKey ||
            event.altKey
          ) {
            return;
          }

          event.preventDefault();
          if (window.location.hash !== href) {
            window.history.pushState(null, '', href);
          }
          lenis.scrollTo(target);
        };

        link.addEventListener('click', handler);
        anchorListeners.push({ link, handler });
      });

      gsap.fromTo(
        '.hero__line-inner',
        { yPercent: 110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.09,
          ease: 'power3.out',
          force3D: true,
          delay: 0.12,
        },
      );
      gsap.fromTo(
        '.hero__availability-item',
        { y: 12, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.56,
          stagger: 0.2,
          ease: 'power2.out',
          force3D: true,
          delay: 0.18,
        },
      );
      gsap.fromTo(
        ['.hero__bio', '.hero__actions', '.hero__focus'],
        { y: 12, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power2.out',
          force3D: true,
          delay: 0.46,
        },
      );

      const heroPortrait = document.querySelector<HTMLElement>(
        '[data-motion-scroll="hero-portrait"]',
      );
      const heroEntry = document.querySelector<HTMLElement>(
        '[data-motion-enter="hero-portrait"]',
      );

      if (heroPortrait) {
        const opacity = Number.parseFloat(window.getComputedStyle(heroPortrait).opacity);
        gsap.fromTo(
          heroPortrait,
          { opacity: 0 },
          {
            opacity: Number.isFinite(opacity) ? opacity : 1,
            duration: 1.15,
            ease: 'power3.out',
            force3D: true,
          },
        );
      }

      if (heroEntry) {
        animateImageEntrance(heroEntry, 1.04, 1.15);
      }

      const entranceScales: Record<string, { scale: number; duration: number }> = {
        octahedral: { scale: 0.94, duration: 0.95 },
        genomic: { scale: 1.08, duration: 1.1 },
        'analytical-prism': { scale: 0.92, duration: 0.9 },
      };

      enterTargets.forEach((target) => {
        const entry = target.dataset.motionEnter;
        const settings = entry ? entranceScales[entry] : null;
        if (settings) {
          animateImageEntrance(target, settings.scale, settings.duration);
        }
      });

      const revealScrollTargets = scrollTargets.filter(
        (target) => target.dataset.motionScroll !== 'hero-portrait',
      );
      revealScrollTargets.forEach(revealImage);

      animateDivider('.research__divider', '#research');
      animateEach('[data-research-study]', 'top 82%');
      animateDivider('.capabilities__divider', '#skills');
      animateEach('[data-capabilities-panel]', 'top 84%');
      animateGroup('[data-capability-row]', '[data-capabilities-panel="verified"]');
      animateDivider('.education__divider', '#education');
      animateEach('[data-education-panel]', 'top 84%');
      animateGroup('[data-education-training-row]', '#education', 'top 82%');
      animateDivider('.about__divider', '#about');
      animateEach('[data-about-narrative]', 'top 84%');
      animateGroup('[data-about-principle]', '#about', 'top 78%');
      animateGroup('[data-about-card], [data-about-track]', '#about', 'top 76%', 0.1);
      animateDivider('.contact__divider', '#contact');
      animateEach('[data-contact-card]', 'top 84%');
      animateGroup('[data-contact-row]', '#contact', 'top 78%', 0.1);

      addIdleMotion(
        document.querySelector<HTMLElement>('[data-motion-idle="octahedral"]'),
        { y: -7, rotation: -1.5 },
        { y: 7, rotation: 1.5 },
        5.5,
      );
      addIdleMotion(
        document.querySelector<HTMLElement>('[data-motion-idle="genomic"]'),
        { y: -3, scale: 1 },
        { y: 3, scale: 1.03 },
        7,
      );
      addIdleMotion(
        document.querySelector<HTMLElement>('[data-motion-idle="node-lattice"]'),
        { x: -8, y: -6 },
        { x: 8, y: 6 },
        11,
      );
      addIdleMotion(
        document.querySelector<HTMLElement>('[data-motion-idle="analytical-prism"]'),
        { y: -6, rotation: -2 },
        { y: 6, rotation: 2 },
        6,
      );
      addIdleMotion(
        document.querySelector<HTMLElement>('[data-motion-idle="orbital-arc"]'),
        { scale: 1, rotation: -1.5 },
        { scale: 1.035, rotation: 1.5 },
        8.5,
      );

      if (conditions?.desktop) {
        if (heroPortrait) {
          gsap.to(heroPortrait, {
            y: 32,
            scale: 1.03,
            ease: 'none',
            force3D: true,
            scrollTrigger: {
              trigger: '#home',
              start: 'top top',
              end: 'bottom top',
              scrub: 1.25,
            },
          });
        }

        gsap.fromTo(
          '.hero__aura',
          { y: 0 },
          {
            y: -24,
            ease: 'none',
            force3D: true,
            scrollTrigger: {
              trigger: '#home',
              start: 'top top',
              end: 'bottom top',
              scrub: 1.25,
            },
          },
        );
        addScrollMotion(
          document.querySelector<HTMLElement>('[data-motion-scroll="octahedral"]'),
          '[data-research-study="transition-metal"]',
          { y: -14, rotation: -6 },
          { y: 14, rotation: 6 },
          1.3,
        );
        addScrollMotion(
          document.querySelector<HTMLElement>('[data-motion-scroll="genomic"]'),
          '[data-research-study="genomic-data"]',
          { y: -18, scale: 1 },
          { y: 18, scale: 1.07 },
          1.4,
        );
        addScrollMotion(
          document.querySelector<HTMLElement>('[data-motion-scroll="node-lattice"]'),
          '#skills',
          { y: -28 },
          { y: 28 },
          1.5,
        );
        addScrollMotion(
          document.querySelector<HTMLElement>('[data-motion-scroll="analytical-prism"]'),
          '#about',
          { y: 24, rotation: -4 },
          { y: -24, rotation: 4 },
          1.3,
        );
        addScrollMotion(
          document.querySelector<HTMLElement>('[data-motion-scroll="orbital-arc"]'),
          '#contact',
          { y: -16, rotation: -3, scale: 1 },
          { y: 16, rotation: 6, scale: 1.05 },
          1.35,
        );

        if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
          const heroTilt = addTranslationTilt(
            document.querySelector<HTMLElement>('#home'),
            document.querySelector<HTMLElement>('[data-motion-pointer="hero-portrait"]'),
            6,
            4,
          );
          const chemistryTilt = addRotationTilt(
            document.querySelector<HTMLElement>('.research__visual--chemistry'),
            document.querySelector<HTMLElement>('[data-motion-pointer="octahedral"]'),
            5,
          );
          const prismTilt = addRotationTilt(
            document.querySelector<HTMLElement>('.about__story'),
            document.querySelector<HTMLElement>('[data-motion-pointer="analytical-prism"]'),
            6,
          );

          [heroTilt, chemistryTilt, prismTilt].forEach((cleanup) => {
            if (cleanup) {
              pointerCleanups.push(cleanup);
            }
          });
        }
      }

      ScrollTrigger.refresh();

      return () => {
        anchorListeners.forEach(({ link, handler }) => {
          link.removeEventListener('click', handler);
        });
        pointerCleanups.forEach((cleanup) => cleanup?.());
        unsubscribeLenisScroll();
        gsap.ticker.remove(tickLenis);
        gsap.ticker.lagSmoothing(500, 33);
        lenis.destroy();
      };
    },
  );
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeAnimations, { once: true });
} else {
  initializeAnimations();
}
