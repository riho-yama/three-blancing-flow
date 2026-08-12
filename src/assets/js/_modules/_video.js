import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default () => {
  const video = document.querySelector(".video__display");
  if (!video) return;

  const wrapper = video.closest(".video-wrapper");

  if (wrapper) {
    const makeup = document.querySelector(".makeup");
    if (makeup) {
      ScrollTrigger.create({
        trigger: makeup,
        start: "top bottom",
        onEnter: () => wrapper.classList.add("hide"),
        onLeaveBack: () => wrapper.classList.remove("hide"),
      });
    }
  }

  const pcSrc = video.querySelector(".pc-video").src;
  const spSrc = video.querySelector(".sp-video").src;
  video.src = window.innerWidth < 769 ? spSrc : pcSrc;
  video.load();

  ScrollTrigger.create({
    trigger: video,
    start: "top bottom",
    once: true,
    onEnter: () => video.play(),
  });
};
