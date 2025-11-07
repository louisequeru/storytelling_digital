import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const tl1 = gsap.timeline();
tl1.to(".homepage-marjane-bubble", { opacity: 1 }, 3);
tl1.to(".homepage-marjane-1", { opacity: 0 }, 3, "0");
tl1.to(".homepage-marjane-2", { opacity: 1 }, 3, "0");
tl1.to(".homepage-marjane-button", { delay: 1, opacity: 1 });

const button = document.querySelector(".homepage-marjane-button");
const homepage = document.querySelector(".homepage");

// window.addEventListener("load", () => {
//   const homepage = document.querySelector(".homepage");

//   // Check if the .homepage element exists and is visible
//   if (homepage && !homepage.classList.contains("is-hidden")) {
//     disableScroll();
//   } else {
//     enableScroll(); // Ensure scrolling is enabled if not on .homepage
//   }
// });

// // Utility functions to disable and enable scrolling
// function disableScroll() {
//   document.body.style.overflow = "hidden";
// }

// function enableScroll() {
//   document.body.style.overflow = "";
// }

const tl2 = gsap.timeline({ paused: true });
tl2.to(".title-character", { delay: 2, opacity: 1, y: 1 });

if (button !== null) {
  document.body.style.overflow = "hidden";
  button.addEventListener("click", () => {
    document.body.style.overflow = "";
    // homepage.classList.add("is-hidden");
    tl2.play();
  });
}

// gsap.to(".title", {
//   scrollTrigger: {
//     trigger: ".title-character",
//     start: "top top",
//     end: "+=300%",
//     pin: true,
//     scrub: true,
//     markers: true,
//   },
//   delay: 2,
//   opacity: 1,
// });

const tl3 = gsap.timeline({
  scrollTrigger: {
    trigger: ".introduction",
    start: "top top",
    end: "+=7000",
    scrub: true,
    pin: true,
    markers: true,
    anticipatePin: 1,
  },
});

tl3.to(".introduction-bubble-1", { delay: 2, opacity: 1 });
tl3.to(".introduction-bubble-2", { delay: 4, opacity: 1 });
tl3.to(".introduction-bubble-3", { delay: 6, opacity: 1 });
tl3.to(".introduction-choices", { delay: 8, opacity: 1 });

gsap.to(".justice-stories", {
  scrollTrigger: {
    trigger: ".justice-mask",
    start: "top top",
    end: "+=600%",
    pin: true,
    scrub: true,
    markers: true,
  },
  x: "-75%",
  ease: "sine.inOut",
});

gsap.to(".justice-footer-mask", {
  yPercent: -100,
  ease: "none",
  scrollTrigger: {
    trigger: ".justice-footer-container",
    start: "top 50%",
    end: "bottom 60%",
    scrub: true,
  },
});
