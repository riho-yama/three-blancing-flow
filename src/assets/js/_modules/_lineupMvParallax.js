import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// .lineup_mv-wrap はページ内に複数あるため、要素ごとに個別のパララックスを作る
// front(下)とcover(重なっているクロスフェード用の画像)を同じ動きにすることで、
// フェード中に2枚がズレて見えないようにする
function createParallax(wrap, trigger) {
  const targets = wrap.querySelectorAll(".front, .cover");
  if (!targets.length || !trigger) return;
  gsap.fromTo(
    targets,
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
  const wraps = document.querySelectorAll(".lineup_mv-wrap");
  if (!wraps.length) return;
  const mm = gsap.matchMedia();

  // PC: lineup_mv-wrapがposition:stickyで固定されるため、
  // 実際にスクロールする親(.lineup-inner)の距離を基準にする
  mm.add("(min-width: 769px)", () => {
    wraps.forEach((wrap) => {
      createParallax(wrap, wrap.closest(".lineup-inner"));
    });
  });

  // SP: lineup_mv-wrapは固定されず通常どおり流れるので、
  // 画像自体が画面を通過する間だけ動くようにする
  mm.add("(max-width: 768px)", () => {
    wraps.forEach((wrap) => {
      createParallax(wrap, wrap);
    });
  });
};
