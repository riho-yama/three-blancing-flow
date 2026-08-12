import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default () => {
  // SP時バナーのパララックス
  const spBanner = document.querySelector('.intro__img-sp')
  const spBannerImg = document.querySelector('.intro__img-sp img')
  gsap.set(spBanner, { overflow: 'hidden' })
  gsap.set(spBannerImg, { scale: 1.0 })
  gsap.fromTo(
    spBannerImg, {
      y: `-14%`,
    }, {
      y: `0%`,
      scrollTrigger: {
        trigger: spBanner,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
      ease: 'none',
    },
  )

  // SP時のトグル
  document.querySelector('.intro__toggle').addEventListener('click', function(e) {
    e.preventDefault()
    this.classList.toggle('is-open')

    const toggleTarget = document.querySelector('.intro__lead__toggle')
    toggleTarget.classList.toggle('is-open')
    toggleTarget.style.height = this.classList.contains('is-open')
      ? `${toggleTarget.scrollHeight}px`
      : '0px'

    setTimeout(() => {
      ScrollTrigger.refresh()
    }, 300)
  })
}