// 플러그인은 사용하기 전에 한 번 등록합니다.
gsap.registerPlugin(ScrollTrigger);

// CSS 선택자로만 DOM 요소를 선택합니다.
// GSAP에도 ".box-to" 같은 CSS 선택자를 바로 넘길 수 있습니다.
const toBtn = document.querySelector(".btn-to");
const fromBtn = document.querySelector(".btn-from");
const fromToBtn = document.querySelector(".btn-from-to");
const staggerBtn = document.querySelector(".btn-stagger");
const easeBtn = document.querySelector(".btn-ease");
const playBtn = document.querySelector(".btn-play");
const pauseBtn = document.querySelector(".btn-pause");
const reverseBtn = document.querySelector(".btn-reverse");
const restartBtn = document.querySelector(".btn-restart");

// 자주 쓰는 속성
// x, y: 이동(px)  rotation: 회전(도)  scale: 크기(배)  opacity: 투명도(0~1)
// duration: 걸리는 시간(초)  delay: 기다리는 시간(초)  ease: 속도 변화

// 1. gsap.to(): 지금 상태 → 지정한 상태
const toTween = gsap.to(".box-to", {
    x: 200,
    rotation: 360,
    duration: 1,
});

toBtn.addEventListener("click", function () {
    toTween.restart();
});

// 2. gsap.from(): 지정한 상태 → 원래 상태
const fromTween = gsap.from(".box-from", {
    y: 80,
    opacity: 0,
    duration: 1,
});

fromBtn.addEventListener("click", function () {
    fromTween.restart();
});

// 3. gsap.fromTo(): 시작 상태 → 끝 상태
const fromToTween = gsap.fromTo(".box-from-to", {
    x: 200,
    scale: 0.5,
}, {
    x: 0,
    scale: 1.2,
    duration: 1,
});

fromToBtn.addEventListener("click", function () {
    fromToTween.restart();
});

// 4. stagger: 요소마다 0.15초씩 늦게 시작
const staggerTween = gsap.from(".box-stagger", {
    y: 80,
    opacity: 0,
    duration: 0.6,
    stagger: 0.15,
});

staggerBtn.addEventListener("click", function () {
    staggerTween.restart();
});

// 5. ease: 요소의 data-ease 값을 하나씩 꺼내 적용
const easeTweens = gsap.utils.toArray(".ball").map(function (ball) {
    return gsap.to(ball, {
        x: 150,
        duration: 1.5,
        ease: ball.dataset.ease,
    });
});

easeBtn.addEventListener("click", function () {
    easeTweens.forEach(function (tween) {
        tween.restart();
    });
});

// 6. gsap.timeline(): 순서대로 이어서 실행
// defaults에 적은 값은 아래 모든 단계에 적용됩니다.
const timeline = gsap.timeline({
    paused: true,
    defaults: { duration: 0.6, ease: "power2.inOut" },
});

timeline
    .to(".box-timeline", { x: 200 })
    .to(".box-timeline", { rotation: 180, borderRadius: "50%" })
    .to(".box-timeline", { scale: 1.5 }, "<") // "<": 바로 앞 단계와 동시에 시작
    .to(".box-timeline", { x: 0, scale: 1 }, "+=0.3"); // "+=0.3": 0.3초 쉬고 시작

playBtn.addEventListener("click", function () {
    timeline.play();
});

pauseBtn.addEventListener("click", function () {
    timeline.pause();
});

reverseBtn.addEventListener("click", function () {
    timeline.reverse();
});

restartBtn.addEventListener("click", function () {
    timeline.restart();
});

// 7. ScrollTrigger: 스크롤 위치에 맞춰 움직임
gsap.to(".box-scroll", {
    x: 200,
    rotation: 360,
    ease: "none",
    scrollTrigger: {
        trigger: ".demo-scroll",
        start: "top 80%", // 요소의 위쪽이 화면 80% 지점에 닿으면 시작
        end: "top 20%", // 요소의 위쪽이 화면 20% 지점에 닿으면 끝
        scrub: true, // 스크롤한 만큼만 움직임
        // markers: true, // 주석을 풀면 시작과 끝 위치가 화면에 보입니다.
    },
});
