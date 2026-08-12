import Swiper from "swiper/bundle";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* ページネーション表示を「01 / 04」形式で更新（複製スライドを除いた実インデックスを使用） */
const updatePagination = (swiper, total) => {
  const pad = (num) => String(num).padStart(2, "0");
  const area = swiper.el.closest(".makeup-swiper-area");
  area.querySelector(".makeup-swiper__pagination__current").textContent = pad(
    (swiper.realIndex % total) + 1
  );
  area.querySelector(".makeup-swiper__pagination__total").textContent =
    pad(total);
};

export default () => {
  const el = document.querySelector(".makeup-swiper");
  if (!el) return;

  const wrapper = el.querySelector(".swiper-wrapper");
  const slides = [...wrapper.querySelectorAll(".swiper-slide")];
  const total = slides.length;

  // slidesPerView3(PC)でもloopが途切れないよう要素を2倍に複製（ページネーションはtotalで元の数のまま管理）
  slides.forEach((slide) => wrapper.appendChild(slide.cloneNode(true)));

  new Swiper(el, {
    loop: true,
    slidesPerView: 1.6,
    centeredSlides: true,
    spaceBetween: 12,
    speed: 800,
    autoplay: {
      delay: 4000,
      disableOnInteraction: false,
    },
    navigation: {
      nextEl: ".makeup-swiper__nav--next",
      prevEl: ".makeup-swiper__nav--prev",
    },
    breakpoints: {
      769: {
        slidesPerView: 3,
        spaceBetween: 30,
      },
    },
    on: {
      init: (swiper) => updatePagination(swiper, total),
      slideChange: (swiper) => updatePagination(swiper, total),
      // ResizeObserverによる非同期の再計算でページ全体の高さが変わるため、ScrollTriggerの位置も再計算する
      resize: () => ScrollTrigger.refresh(),
    },
  });
};
