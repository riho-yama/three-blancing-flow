import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function createParallax(targetEl, triggerEl) {
  const target = document.querySelector(targetEl);
  const trigger = document.querySelector(triggerEl);
  gsap.fromTo(
    target,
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
  createParallax(".obi-parallax__img img", ".obi-parallax");
};
