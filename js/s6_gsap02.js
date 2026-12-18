gsap.registerPlugin(ScrollTrigger);

// 주석을 풀면 모든 예시의 시작과 끝 위치가 화면에 표시됩니다.
// ScrollTrigger.defaults({ markers: true });

// CSS 선택자로만 DOM 요소를 선택합니다.
const horizontal = document.querySelector(".horizontal");
const track = document.querySelector(".track");

// gsap.matchMedia(): 조건이 바뀌면 안에서 만든 애니메이션을 모두 지우고 다시 만듭니다.
// 화면 고정(pin)이 있으면 ScrollTrigger는 페이지 위에서 아래 순서로 만들어야 위치가 맞습니다.
const mm = gsap.matchMedia();

mm.add({
    isMobile: "(max-width: 720px)",
    isDesktop: "(min-width: 721px)",
    reduceMotion: "(prefers-reduced-motion: reduce)",
}, function (context) {
    const { isMobile, reduceMotion } = context.conditions;

    // 1. 진행률 막대: trigger 없이 페이지 전체(0 ~ "max")를 기준으로 움직입니다.
    gsap.to(".progress-bar", {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
            start: 0,
            end: "max",
            scrub: 0.3, // 숫자를 넣으면 그 시간(초)만큼 부드럽게 따라옵니다.
        },
    });

    // 2. 화면 고정 + 타임라인: 낮에서 밤으로 바뀝니다.
    // 값을 함수로 넣으면 창 크기에 맞춰 다시 계산할 수 있습니다.
    function getSkyDistance() {
        return window.innerHeight * 0.6;
    }

    gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
            trigger: ".sky",
            start: "top top",
            end: "+=200%", // 화면 높이의 2배만큼 스크롤하는 동안 고정
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true, // 창 크기가 바뀌면 함수 값을 다시 계산
        },
    })
        .to(".sun", { y: getSkyDistance, duration: 1 })
        .to(".sky", { backgroundColor: "#f3a25f", duration: 0.6 }, "<")
        .to(".sky", { backgroundColor: "#14203f", color: "#ffffff", duration: 0.6 })
        .to(".hill", { backgroundColor: "#0b3d2c", duration: 0.6 }, "<")
        .from(".moon", { y: getSkyDistance, duration: 1 }, "<0.2")
        .from(".star", { opacity: 0, scale: 0, duration: 0.3, stagger: 0.05 }, "<0.3")
        .to({}, { duration: 0.3 }); // 빈 동작으로 마지막 장면을 잠시 유지

    // 3. 가로 스크롤: 화면 밖으로 넘친 길이만큼 왼쪽으로 이동합니다.
    function getOverflow() {
        return track.offsetWidth - horizontal.clientWidth;
    }

    const horizontalTween = gsap.to(".track", {
        x: function () {
            return -getOverflow();
        },
        ease: "none", // containerAnimation을 쓰려면 반드시 "none"이어야 합니다.
        scrollTrigger: {
            trigger: ".horizontal",
            start: "top top",
            end: function () {
                return "+=" + getOverflow();
            },
            pin: true,
            scrub: true,
            invalidateOnRefresh: true,
        },
    });

    // 가로로 움직이는 요소 안에서는 top, bottom 대신 left, right로 위치를 정합니다.
    gsap.utils.toArray(".panel").forEach(function (panel) {
        gsap.from(panel.querySelector(".panel-circle"), {
            scale: 0.3,
            ease: "none",
            scrollTrigger: {
                trigger: panel,
                containerAnimation: horizontalTween,
                start: "left right",
                end: "center center",
                scrub: true,
            },
        });
    });

    // 4. snap: 타임라인 라벨 위치에 맞춰 멈춥니다.
    gsap.timeline({
        defaults: { ease: "none", duration: 1 },
        scrollTrigger: {
            trigger: ".snap",
            start: "top top",
            end: "+=200%",
            pin: true,
            scrub: true,
            snap: {
                snapTo: "labelsDirectional", // 스크롤하던 방향의 다음 라벨
                duration: { min: 0.2, max: 0.6 },
                ease: "power1.inOut",
            },
        },
    })
        .addLabel("first")
        .from(".snap-panel-2", { yPercent: 100 })
        .addLabel("second")
        .from(".snap-panel-3", { yPercent: 100 })
        .addLabel("third");

    // 5. batch: 같은 때 들어온 요소들이 배열로 전달됩니다.
    gsap.set(".tile", { opacity: 0, y: reduceMotion ? 0 : 60 });

    ScrollTrigger.batch(".tile", {
        start: "top 85%",
        batchMax: isMobile ? 2 : 3, // 한 번에 묶을 최대 개수
        onEnter: function (tiles) {
            gsap.to(tiles, { opacity: 1, y: 0, duration: 0.6, stagger: 0.12, overwrite: true });
        },
        onLeaveBack: function (tiles) {
            gsap.to(tiles, { opacity: 0, y: reduceMotion ? 0 : 60, duration: 0.3, overwrite: true });
        },
    });

    // 6. toggleActions: "들어올 때 / 지나갈 때 / 다시 들어올 때 / 위로 나갈 때"
    // 쓸 수 있는 값: play, pause, resume, restart, reset, reverse, complete, none
    gsap.from(".count", {
        textContent: 0,
        duration: 1.5,
        ease: "power1.out",
        snap: { textContent: 1 }, // 소수점 없이 1 단위로 표시
        scrollTrigger: {
            trigger: ".count-list",
            start: "top 80%",
            toggleActions: "restart none restart reset",
        },
    });

    // 7. 스크롤 속도: getVelocity()는 1초에 움직인 픽셀 수를 돌려줍니다.
    if (reduceMotion) {
        return;
    }

    // quickTo: 자주 바뀌는 값을 가볍게 갱신하는 함수를 만듭니다.
    const skewTo = gsap.quickTo(".skew-list", "skewY", { duration: 0.4, ease: "power3" });
    const clampSkew = gsap.utils.clamp(-10, 10);

    ScrollTrigger.create({
        trigger: ".velocity",
        start: "top bottom",
        end: "bottom top",
        onUpdate: function (self) {
            skewTo(clampSkew(self.getVelocity() / -300));
        },
    });

    function resetSkew() {
        skewTo(0);
    }

    ScrollTrigger.addEventListener("scrollEnd", resetSkew);

    // 조건이 바뀔 때 직접 등록한 이벤트를 정리합니다.
    return function () {
        ScrollTrigger.removeEventListener("scrollEnd", resetSkew);
    };
});
