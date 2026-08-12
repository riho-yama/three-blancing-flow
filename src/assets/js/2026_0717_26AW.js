import { ScrollTrigger } from "gsap/ScrollTrigger";
import opening from "./_modules/_opening";
import scroll from "./_modules/_scroll";
import intro from "./_modules/_intro";
import lookBgParallax from "./_modules/_lookBgParallax";
import video from "./_modules/_video";
import menu from "./_modules/_menu";
import mainColorSlider from "./_modules/_mainColorSlider";
import originalVideo from "./_modules/_originalVideo";
import makeup from "./_modules/_makeup";
import obiParallax from "./_modules/_obiParallax";
import itemPoint from "./_modules/_itemPoint";

window.addEventListener("load", () => {
  opening();
  scroll();
  intro();
  video();
  menu();
  makeup();

  lookBgParallax();
  mainColorSlider();
  originalVideo();
  obiParallax();
  itemPoint();

  // makeupのSwiper初期化などDOM変更後にScrollTriggerの位置を再計算し、activeの早期付与を防ぐ
  ScrollTrigger.refresh();
  // SwiperのResizeObserverが最終レイアウト確定前に発火する場合があるための保険
  setTimeout(() => ScrollTrigger.refresh(), 500);

  // UA
  if (navigator.userAgent.includes("Windows")) {
    document.querySelector(".three-26AW").classList.add("windows");
  }
});
