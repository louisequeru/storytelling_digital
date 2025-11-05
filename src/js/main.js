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

button.addEventListener("click", () => {
  homepage.classList.add("is-hidden");
  tl2.play();
});

const tl2 = gsap.timeline({ paused: true });
tl2.to(".title-character", { delay: 2, opacity: 1 });

const tl3 = gsap.timeline({
  scrollTrigger: {
    trigger: ".introduction",
    end: "top top",
    end: "+=7000",
    scrub: true,
    pin: true,
    // markers: true,
    anticipatePin: 1,
  },
});

tl3.to(".introduction-bubble-1", { delay: 2, opacity: 1 });
tl3.to(".introduction-bubble-2", { delay: 4, opacity: 1 });
tl3.to(".introduction-bubble-3", { delay: 6, opacity: 1 });
tl3.to(".introduction-choices", { delay: 8, opacity: 1 });
