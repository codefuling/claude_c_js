// CSS 선택자로만 DOM 요소를 선택합니다.
const video = document.querySelector(".stage-video");
const progressText = document.querySelector(".progress-text");

// 전체 진행에 필요한 휠 deltaY 합계입니다. (100 × 30칸 ≈ 마우스 휠 2바퀴)
// 값을 키우면 느려지고, 줄이면 빨라집니다.
const SCROLL_DISTANCE = 3000;

// deltaMode가 줄(1) 단위일 때 픽셀로 환산하는 값입니다.
const PIXELS_PER_LINE = 16;

// 키보드 한 번에 움직이는 deltaY 값입니다.
const KEY_STEP_PX = 100;

// 목표 시간을 따라가는 보간 비율입니다. (0~1, 클수록 빠르게 따라감)
const LERP_FACTOR = 0.15;

// 현재 시간과 목표 시간의 차이가 이 값(초) 이하면 시킹하지 않습니다.
const SEEK_EPSILON = 0.005;

// 진행률 0~1 (0: 첫 프레임, 1: 마지막 프레임)
let progress = 0;

// 화면에 실제로 적용된 영상 시간(보간 결과)
let displayTime = 0;

// 영상이 충분히 로드되어 스크롤 제어를 켤 수 있는지 여부
let isReady = false;

let touchLastY = 0;

function clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
}

// 휠 deltaY를 픽셀 단위로 맞춥니다.
function normalizeWheelDelta(event) {
    if (event.deltaMode === 1) {
        return event.deltaY * PIXELS_PER_LINE;
    }

    if (event.deltaMode === 2) {
        return event.deltaY * window.innerHeight;
    }

    return event.deltaY;
}

function updateProgressView() {
    progressText.textContent = `${Math.round(progress * 100)}%`;
}

// 스크롤 영상이 끝난 뒤 사이트 영역이 천천히 나타나는 전환 시간(ms)
const TRANSITION_MS = 1400;

let isTransitioning = false;

// 시작과 끝이 천천히 움직이는 easing 함수입니다.
function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

// 영상 스크롤이 끝나면 화면 전체를 아래 사이트 영역으로 천천히 이동합니다.
function startIntroTransition() {
    isTransitioning = true;

    const startY = window.scrollY;
    const endY = window.innerHeight;
    const startTime = performance.now();

    function step(now) {
        const t = Math.min((now - startTime) / TRANSITION_MS, 1);
        window.scrollTo(0, startY + (endY - startY) * easeInOutCubic(t));

        if (t < 1) {
            requestAnimationFrame(step);
        } else {
            isTransitioning = false;
        }
    }

    requestAnimationFrame(step);
}

// 진행률을 갱신합니다. 제어를 가져갔으면 true, 페이지 스크롤에 넘기면 false를 반환합니다.
function applyDelta(deltaPx) {
    // 전환 애니메이션 중에는 다른 입력을 모두 막습니다.
    if (isTransitioning) {
        return true;
    }

    // 영상 로드 전이거나, 스테이지 밖으로 스크롤된 상태면 일반 스크롤을 사용합니다.
    if (!isReady || window.scrollY > 0 || deltaPx === 0) {
        return false;
    }

    const direction = Math.sign(deltaPx);

    // 처음 경계(0)에서 위로 나가려는 입력만 페이지 스크롤로 넘깁니다.
    if (direction < 0 && progress <= 0) {
        return false;
    }

    progress = clamp(progress + deltaPx / SCROLL_DISTANCE, 0, 1);
    updateProgressView();

    // 영상이 끝까지 진행되면 사이트 영역으로 천천히 전환합니다.
    if (progress >= 1 && direction > 0) {
        startIntroTransition();
    }

    return true;
}

function markReady() {
    if (isReady) {
        return;
    }

    isReady = true;
    video.pause();
}

video.addEventListener("canplaythrough", markReady);

// 이미 로드가 끝난 경우를 대비합니다. (HAVE_ENOUGH_DATA = 4)
if (video.readyState >= 4) {
    markReady();
}

// 진행률을 영상 시간으로 보간해 적용합니다.
function animate() {
    if (isReady) {
        const targetTime = progress * video.duration;
        displayTime += (targetTime - displayTime) * LERP_FACTOR;

        // 시킹 중에는 새 시간을 설정하지 않아 시킹이 깨지지 않게 합니다.
        if (!video.seeking && Math.abs(video.currentTime - displayTime) > SEEK_EPSILON) {
            video.currentTime = displayTime;
        }
    }

    requestAnimationFrame(animate);
}

// 마우스 휠 / 트랙패드
window.addEventListener("wheel", function (event) {
    if (applyDelta(normalizeWheelDelta(event))) {
        event.preventDefault();
    }
}, { passive: false });

// 키보드
window.addEventListener("keydown", function (event) {
    let deltaPx = 0;

    if (event.key === "ArrowDown" || event.key === "PageDown" || event.key === " ") {
        deltaPx = KEY_STEP_PX;
    } else if (event.key === "ArrowUp" || event.key === "PageUp") {
        deltaPx = -KEY_STEP_PX;
    }

    if (applyDelta(deltaPx)) {
        event.preventDefault();
    }
});

// 모바일 터치: 세로 이동량을 같은 방식으로 사용합니다.
window.addEventListener("touchstart", function (event) {
    touchLastY = event.touches[0].clientY;
}, { passive: true });

window.addEventListener("touchmove", function (event) {
    const currentY = event.touches[0].clientY;
    const deltaPx = touchLastY - currentY;
    touchLastY = currentY;

    if (applyDelta(deltaPx)) {
        event.preventDefault();
    }
}, { passive: false });

updateProgressView();
requestAnimationFrame(animate);
