import { ScrollTrigger } from "gsap/ScrollTrigger";
import opening from "./_modules/_opening";
import scroll from "./_modules/_scroll";
import lookBgParallax from "./_modules/_lookBgParallax";
import menu from "./_modules/_menu";
import originalVideo from "./_modules/_originalVideo";
import obiParallax from "./_modules/_obiParallax";
import introParallax from "./_modules/_introParallax";
import scienceParallax from "./_modules/_scienceParallax";
import essentialOilParallax from "./_modules/_essentialOilParallax";
import lineupMvParallax from "./_modules/_lineupMvParallax";
import anchorLink from "./_modules/_anchorLink";

window.addEventListener("load", () => {
  opening();
  scroll();
  menu();

  lookBgParallax();
  originalVideo();
  obiParallax();
  introParallax();
  scienceParallax();
  essentialOilParallax();
  lineupMvParallax();
  anchorLink();

  initSeriesOverlay();

  

  // UA
  if (navigator.userAgent.includes("Windows")) {
    document.querySelector(".three-26blance-flow").classList.add("windows");
  }
});

function initSeriesOverlay() {
  const isPc = () => window.innerWidth >= 769
  const overlays = document.querySelectorAll('.series__item__overlay')

  document.querySelectorAll('.series__item__img-wrap').forEach(wrap => {
    wrap.addEventListener('mouseenter', () => {
      if (!isPc()) return
      overlays.forEach(o => o.classList.remove('is-active'))
      const overlay = wrap.querySelector('.series__item__overlay')
      if (overlay) overlay.classList.add('is-active')
    })
  })

}