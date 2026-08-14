import { gsap } from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";

gsap.registerPlugin(ScrollToPlugin);


export default () => {
  const DURATION = 0.8; 
  const OFFSET = 0; 

  document.addEventListener("click", (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;

    const hash = link.getAttribute("href");
    
    if (!hash || hash === "#") return;

    const target = document.querySelector(hash);
    if (!target) return; 

    e.preventDefault();

    const offset = Number(link.dataset.offset) || OFFSET;

    gsap.to(window, {
      duration: DURATION,
      ease: "power2.inOut",
      scrollTo: { y: target, offsetY: offset },
    });

    // URLのハッシュを更新（戻る/進むが効くように履歴へ積む）
    history.pushState(null, "", hash);
  });
};
