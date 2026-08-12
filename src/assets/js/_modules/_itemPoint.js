import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* .item-mv内の.pointクリックで.pointと.open-pointにpoint-showを付与、.point-closeクリックで解除 */
export default () => {
  document.querySelectorAll(".item-mv").forEach((itemMv) => {
    const point = itemMv.querySelector(".point");
    const openPoint = itemMv.querySelector(".open-point");
    const pointClose = itemMv.querySelector(".point-close");
    if (!point || !openPoint) return;

    point.addEventListener("click", () => {
      point.classList.add("point-show");
      openPoint.classList.add("point-show");
    });

    pointClose?.addEventListener("click", () => {
      point.classList.remove("point-show");
      openPoint.classList.remove("point-show");
    });

    // スマホの時のみ、item-mvが画面中央に来たら一度だけpoint-showを付与
    if (window.innerWidth < 769) {
      ScrollTrigger.create({
        trigger: itemMv,
        start: "center 65%",
        once: true,
        onEnter: () => {
          point.classList.add("point-show");
          openPoint.classList.add("point-show");
        },
      });
    }
  });
};
