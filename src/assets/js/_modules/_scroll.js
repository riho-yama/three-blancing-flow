import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**　メニュー */
function initializeMenu() {
  ScrollTrigger.create({
    trigger: document.querySelector(".mv"),
    start: "bottom top",
    endTrigger: document.querySelector(".banner-area"),
    end: "top bottom",
    toggleClass: {
      targets: document.querySelector(".menu--sticky"),
      className: "active",
    },
  });
}

/** ラインナップアンカーの表示切り替え(PCのみ) */
function initializeLineupAnchor() {
  if (window.innerWidth < 769) return;

  ScrollTrigger.create({
    trigger: document.querySelector(".lineup-wrapper"),
    start: "top top",
    end: "bottom center",
    toggleClass: {
      targets: document.querySelector(".lineup-anchor__wrapper"),
      className: "show",
    },
  });
}

/** ラインナップアンカーのアクティブ切り替え(対応するidが画面インしている間だけactive) */
function initializeLineupAnchorActive() {
  const anchorItems = document.querySelectorAll(".lineup-anchor > li");
  if (!anchorItems.length) return;

  ["lineup1", "lineup2", "lineup3"].forEach((id, index) => {
    const section = document.getElementById(id);
    const anchorItem = anchorItems[index];
    if (!section || !anchorItem) return;

    ScrollTrigger.create({
      trigger: section,
      start: "top bottom",
      end: "bottom top",
      onToggle: (self) => {
        if (!self.isActive) return;
        anchorItems.forEach((item) => item.classList.remove("active"));
        anchorItem.classList.add("active");
      },
    });
  });
}

/** .mvをmakeupより下でopacity0にする(makeupより上に戻ったらopacity1) */
function initializeMvHide() {
  const mv = document.querySelector(".mv");
  const makeup = document.querySelector(".makeup");
  if (!mv || !makeup) return;

  ScrollTrigger.create({
    trigger: makeup,
    start: "top bottom",
    onEnter: () => mv.classList.add("hide"),
    onLeaveBack: () => mv.classList.remove("hide"),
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
  initializeMenu();
  initializeLineupAnchor();
  initializeLineupAnchorActive();
  initializeMvHide();
  initializeSpMenu();
  createScrollTriggerAll(".intro");
  createScrollTriggerAll(".item");
  createScrollTriggerAll(".lip-original");
  createScrollTriggerAll(".video");
  createScrollTriggerAll(".makeup");
  createScrollTriggerAll(".satisfy");
  createScrollTriggerAll(".advice");
  createScrollTriggerAll(".present");
};
