import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function createParallax(targetEl, triggerEl) {
  const targets = document.querySelectorAll(targetEl);
  const trigger = document.querySelector(triggerEl);
  if (!targets.length || !trigger) return;
  gsap.fromTo(
    targets,
    {
      yPercent: -5,
    },
    {
      yPercent: -25,
      scrollTrigger: {
        trigger,
        start: "top bottom",
        end: "bottom top",
        scrub: 2,
        ease: "power1.out",
      },
    }
  );
}

export default () => {
  createParallax(".science__parallax img", ".science__parallax");
};
