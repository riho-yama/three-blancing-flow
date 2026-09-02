import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// .essential-oil__mv はページ内に複数あるため、要素ごとに個別のパララックスを作る
function createParallax(trigger) {
  const target = trigger.querySelector("img");
  if (!target) return;
  gsap.fromTo(
    target,
    {
      yPercent: -5,
    },
    {
      yPercent: -15,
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
  document.querySelectorAll(".essential-oil__mv").forEach(createParallax);
};
