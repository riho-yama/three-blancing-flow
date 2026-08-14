import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**　メニュー */
function flowMenu() {
  ScrollTrigger.create({
    trigger: document.querySelector(".lineup-wrapper-top"),
    start: "top bottom",
    endTrigger: document.querySelector(".essential-oil_2"),
    end: "bottom center",
    toggleClass: {
      targets: document.querySelector(".flow-menu__anchor"),
      className: "active",
    },
  });
}
function initializeMenu() {
  const mm = gsap.matchMedia();

  // トリガー要素とstart（トリガー位置）を差し替えて生成するヘルパー
  const createStickyMenuTrigger = (triggerSelector, start) => {
    ScrollTrigger.create({
      trigger: document.querySelector(triggerSelector),
      start,
      endTrigger: document.querySelector(".banner-area"),
      end: "top bottom",
      toggleClass: {
        targets: document.querySelector(".menu--sticky"),
        className: "active",
      },
    });
  };

  // PC（769px以上）
  mm.add("(min-width: 769px)", () => {
    createStickyMenuTrigger(".essential-oil_2", "top top");
  });

  // SP（768px以下）
  mm.add("(max-width: 768px)", () => {
    createStickyMenuTrigger(".mv", "bottom top");
  });
}


/** スマホ用メニューの開閉 */
function initializeSpMenu() {
  const menuEl = document.querySelector(".menu");
  const menuOpenEl = document.querySelector(".menu-sp-anchor-open");
  if (!menuEl || !menuOpenEl) return;

  menuEl.addEventListener("click", () => {
    if (window.innerWidth >= 769) return;
    menuEl.classList.toggle("menu-click");
    menuOpenEl.classList.toggle("menu-click");
    document.body.classList.toggle(
      "overflow-hidden",
      menuOpenEl.classList.contains("menu-click")
    );
  });

  document.querySelectorAll(".menu-sp-anchor__inner a").forEach((link) => {
    link.addEventListener("click", () => {
      menuEl.classList.remove("menu-click");
      menuOpenEl.classList.remove("menu-click");
      document.body.classList.remove("overflow-hidden");
    });
  });
}

/** スクロールトリガー */
function createScrollTriggerAll(
  triggers,
  start = "top-=180 center",
  once = true
) {
  document.querySelectorAll(triggers).forEach((trigger) => {
    ScrollTrigger.create({
      trigger,
      start,
      toggleClass: { targets: trigger, className: "active" },
      once,
    });
  });
}

export default () => {
  flowMenu();
  initializeMenu();
  initializeSpMenu();
  createScrollTriggerAll(".lineup-wrapper");
  createScrollTriggerAll(".intro");
  createScrollTriggerAll(".item");
  createScrollTriggerAll(".lineup_mv-wrap");
  createScrollTriggerAll(".essential-oil");
  createScrollTriggerAll(".series");
  createScrollTriggerAll(".delivery-service");
  createScrollTriggerAll(".step-container");
  createScrollTriggerAll(".first-kit");
  createScrollTriggerAll(".science");
  createScrollTriggerAll(".science__character");
  createScrollTriggerAll(".present");
};
