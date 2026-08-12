import { gsap } from "gsap";

import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default () => {
  /** パララックス */
  function createParallax(targetEl, triggerEl) {
    const target = document.querySelector(targetEl);
    const trigger = document.querySelector(triggerEl);
    gsap.fromTo(
      target,
      {
        yPercent: 0,
      },
      {
        yPercent: -5,
        scrollTrigger: {
          trigger,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
        ease: "none",
      }
    );
  }

  createParallax(".looks__bg__img", ".looks__bg");
};
