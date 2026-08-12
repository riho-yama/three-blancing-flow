import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* original-movieの動画をスクロールで表示されたタイミングで再生（loopはvideoタグのloop属性で対応） */
export default () => {
  document.querySelectorAll(".original-video__display").forEach((video) => {
    ScrollTrigger.create({
      trigger: video,
      start: "top bottom",
      once: true,
      onEnter: () => video.play(),
    });
  });
};
