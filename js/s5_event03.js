// CSS 선택자로만 DOM 요소를 선택합니다.
const video = document.querySelector(".stage-video");
const header = document.querySelector(".site-header");
const village = document.querySelector(".village");
const hills = document.querySelector(".village-hills");
const scroller = document.querySelector(".street-scroller");
const street = document.querySelector(".street");
const stops = [...document.querySelectorAll(".stop")];
const streetButtons = [...document.querySelectorAll(".street-btn")];
const villageLink = document.querySelector('.nav-link[href="#village"]');
const addButtons = document.querySelectorAll(".add-btn");
const cart = document.querySelector(".cart");

/* ---------- 조절하는 값 ---------- */

// 영상 전체를 넘기는 데 필요한 스크롤 거리(px)입니다. 줄이면 빨라집니다.
const VIDEO_DISTANCE = 3000;

// 1px 스크롤할 때 골목이 옆으로 움직이는 거리(px)입니다. 키우면 빨라집니다.
const STREET_SPEED = 2;

// 꺼진 창문 색입니다.
const WINDOW_OFF = "#14143a";

/* ---------- 영상: 원하는 시간으로 이동 ---------- */

let wantedTime = 0;

// 이전 이동이 끝나기 전에는 새 시간을 넣지 않고, 끝나면 최신 시간으로 한 번 더 맞춥니다.
function seekVideo() {
    if (video.readyState >= 1 && !video.seeking && Math.abs(video.currentTime - wantedTime) > 0.01) {
        video.currentTime = wantedTime;
    }
}

video.addEventListener("seeked", seekVideo);
video.addEventListener("loadedmetadata", seekVideo);

/* ---------- 골목: 위치 계산과 바로 가기 ---------- */

// 화면이 고정되어 가로로 움직이는 동안에만 ScrollTrigger가 들어 있습니다.
let streetTrigger = null;

function getOverflow() {
    return Math.max(street.offsetWidth - scroller.clientWidth, 0);
}

// 골목을 지금까지 얼마나 걸었는지(px) 구합니다.
function getWalked() {
    return streetTrigger ? streetTrigger.progress * getOverflow() : scroller.scrollLeft;
}

// 지금 서 있는 집을 메뉴에 표시합니다.
function updateStreetMenu() {
    const center = getWalked() + scroller.clientWidth * 0.6;

    const current = stops.findLastIndex(function (stop) {
        return stop.offsetLeft <= center;
    });

    streetButtons.forEach(function (button, index) {
        button.setAttribute("aria-current", String(index === current));
    });
}

// 골목의 left(px) 지점까지 이동합니다.
function walkTo(left, behavior) {
    const target = Math.min(Math.max(left, 0), getOverflow());

    if (!streetTrigger) {
        scroller.scrollTo({ left: target, behavior });
        return;
    }

    const ratio = target / getOverflow();
    const top = streetTrigger.start + ratio * (streetTrigger.end - streetTrigger.start);
    window.scrollTo({ top, behavior });
}

streetButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const stop = document.querySelector(button.dataset.target);
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        walkTo(stop.offsetLeft - scroller.clientWidth * 0.08, reduceMotion ? "auto" : "smooth");
    });
});

scroller.addEventListener("scroll", updateStreetMenu, { passive: true });

// 고정된 요소는 #village 링크로 찾아갈 수 없으므로 시작 위치로 직접 이동합니다.
villageLink.addEventListener("click", function (event) {
    if (streetTrigger) {
        event.preventDefault();
        walkTo(0, "auto");
    }
});

// Tab 키로 화면 밖 상품에 닿으면 그 상품이 보이도록 골목을 옮깁니다.
street.addEventListener("focusin", function (event) {
    const product = event.target.closest(".product");

    if (streetTrigger && product && event.target.matches(":focus-visible")) {
        const left = product.getBoundingClientRect().left + getWalked();
        walkTo(left - (scroller.clientWidth - product.offsetWidth) / 2, "auto");
    }
});

/* ---------- GSAP ScrollTrigger ---------- */

function setupScroll() {
    gsap.registerPlugin(ScrollTrigger);

    // 조건이 바뀌면 안에서 만든 애니메이션을 지우고 다시 만듭니다.
    // 화면 고정(pin)이 있으므로 페이지 위에서 아래 순서로 만듭니다.
    const mm = gsap.matchMedia();

    mm.add({
        isTall: "(min-height: 600px)",
        isShort: "(max-height: 599.98px)",
        reduceMotion: "(prefers-reduced-motion: reduce)",
    }, function (context) {
        const { isTall, reduceMotion } = context.conditions;

        setupVideo();

        if (!reduceMotion) {
            setupIntroSnap();
        }

        setupProgressBar();

        // 낮은 화면이나 "동작 줄이기" 설정에서는 고정하지 않고 손으로 밀어 봅니다.
        if (isTall && !reduceMotion) {
            setupStreet();
        }

        if (!reduceMotion) {
            setupGifts();
        }

        updateStreetMenu();

        return function () {
            streetTrigger = null;
            village.classList.remove("is-pinned");
        };
    });
}

// 1. pin + scrub: 화면을 고정하고 스크롤로 영상을 앞뒤로 넘깁니다.
function setupVideo() {
    const playhead = { ratio: 0 };

    gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
            trigger: ".stage",
            start: "top top",
            end: "+=" + VIDEO_DISTANCE,
            pin: true,
            scrub: 0.5,
        },
    })
        .to(playhead, {
            ratio: 1,
            duration: 1,
            onUpdate: function () {
                // 맨 끝 시간은 빈 화면이 될 수 있어 조금 남겨 둡니다.
                wantedTime = playhead.ratio * Math.max((video.duration || 0) - 0.03, 0);
                seekVideo();
            },
        })
        .to(".stage-hint", { autoAlpha: 0, duration: 0.08 }, 0.02)
        .to({}, { duration: 0.12 }); // 마지막 장면을 잠시 유지
}

// 2. snap: 영상이 끝나고 스크롤을 멈추면 매장까지 천천히 이어서 내려갑니다.
function setupIntroSnap() {
    ScrollTrigger.create({
        trigger: ".site",
        start: "top bottom",
        end: "top top",
        snap: {
            snapTo: function (value, self) {
                return self.direction > 0 ? 1 : 0;
            },
            duration: { min: 0.8, max: 1.6 },
            delay: 0.05,
            ease: "power2.inOut",
        },
    });
}

// 3. 매장 전체 진행률
function setupProgressBar() {
    gsap.to(".progress-bar", {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
            trigger: ".site",
            start: "top top",
            end: "max", // 아래에서 만드는 고정 구간까지 포함한 페이지 끝
            scrub: 0.3,
        },
    });
}

// 4. 가로 스크롤: 세로로 스크롤한 만큼 골목을 옆으로 걷습니다.
function setupStreet() {
    village.classList.add("is-pinned");
    scroller.scrollLeft = 0;

    const walk = gsap.to(street, {
        x: function () {
            return -getOverflow();
        },
        ease: "none", // containerAnimation을 쓰려면 "none"이어야 합니다.
        scrollTrigger: {
            trigger: village,
            start: function () {
                return "top " + header.offsetHeight + "px";
            },
            end: function () {
                return "+=" + getOverflow() / STREET_SPEED;
            },
            pin: true,
            scrub: true,
            invalidateOnRefresh: true, // 창 크기가 바뀌면 거리를 다시 계산
            onUpdate: function (self) {
                // 먼 산은 골목보다 천천히 움직여 거리감을 줍니다.
                gsap.set(hills, { xPercent: self.progress * -30 });
                updateStreetMenu();
            },
        },
    });

    streetTrigger = walk.scrollTrigger;

    // 5. containerAnimation: 집이 화면 안으로 들어온 가로 위치에 반응합니다.
    stops.forEach(function (stop) {
        gsap.timeline({
            scrollTrigger: {
                trigger: stop,
                containerAnimation: walk,
                start: "left 60%",
                toggleActions: "play none none reverse",
            },
        })
            .from(stop.querySelectorAll(".window"), {
                fill: WINDOW_OFF,
                strokeOpacity: 0,
                duration: 0.2,
                stagger: 0.12,
            })
            .from(stop.querySelectorAll(".product"), {
                y: 60,
                opacity: 0, // autoAlpha를 쓰면 Tab 키로 찾아갈 수 없습니다.
                duration: 0.6,
                stagger: 0.12,
                ease: "power2.out",
            }, 0.25);
    });
}

// 6. 선물 상자가 위에서 차례로 내려앉습니다.
function setupGifts() {
    gsap.from(".gift-image", {
        y: -140,
        autoAlpha: 0,
        duration: 0.9,
        stagger: 0.18,
        ease: "bounce.out",
        scrollTrigger: {
            trigger: ".gift-list",
            start: "top 70%",
            toggleActions: "play none none reverse",
        },
    });
}

// GSAP을 불러오지 못해도 상품 보기와 장바구니는 그대로 쓸 수 있습니다.
if (window.gsap && window.ScrollTrigger) {
    setupScroll();

    // 글꼴이 늦게 적용되면 높이가 달라지므로 위치를 다시 계산합니다.
    document.fonts.ready.then(function () {
        ScrollTrigger.refresh();
    });
} else {
    updateStreetMenu();
}

/* ---------- 장바구니 ---------- */

const ADDED_LABEL_MS = 1400;

let cartCount = 0;
let cartTotal = 0;

addButtons.forEach(function (button) {
    let resetTimer = 0;

    button.addEventListener("click", function () {
        cartCount += 1;
        cartTotal += Number(button.dataset.price);
        cart.textContent = `장바구니 ${cartCount}개, ${cartTotal.toLocaleString("ko-KR")}원`;

        button.textContent = "담았어요";
        button.classList.add("is-added");

        clearTimeout(resetTimer);
        resetTimer = setTimeout(function () {
            button.textContent = "담기";
            button.classList.remove("is-added");
        }, ADDED_LABEL_MS);
    });
});
