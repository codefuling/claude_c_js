// 노엘마켓 모바일 메인
// CSS 선택자로만 DOM 요소를 선택합니다.
const heroTrack = document.querySelector(".hero-track");
const heroCurrent = document.querySelector(".hero-current");
const heroToggle = document.querySelector(".hero-toggle");
const heroNext = document.querySelector(".hero-next");
const newsTrack = document.querySelector(".news-track");
const dots = document.querySelectorAll(".dot");
const dealList = document.querySelector(".deal-list");
const coupon = document.querySelector(".coupon");
const couponTitle = document.querySelector(".coupon-title");
const couponPlus = document.querySelector(".coupon-plus");
const storyTabs = document.querySelectorAll(".story-tab");
const storyPanels = document.querySelectorAll(".story-panel");
const noticeMore = document.querySelector(".notice-more");
const noticeItems = document.querySelectorAll(".notice-item");
const sheets = document.querySelectorAll(".sheet");
const sheetOpeners = document.querySelectorAll(".sheet-open");
const searchInput = document.querySelector(".search-input");
const searchMessage = document.querySelector(".search-message");
const searchList = document.querySelector(".search-list");
const searchTargets = document.querySelectorAll(".deal-name, .category-item");
const cartButton = document.querySelector(".cart-btn");
const cartCount = document.querySelector(".cart-count");
const cartEmpty = document.querySelector(".cart-empty");
const cartItems = document.querySelectorAll(".cart-item");
const toast = document.querySelector(".toast");

// 배너가 자동으로 넘어가는 간격(ms)입니다.
const HERO_DELAY = 4000;

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

/* ---------- 옆으로 넘기기 공통 ---------- */

// 각 칸이 시작되는 가로 위치를 구합니다.
function getLefts(track) {
    const items = [...track.children];
    return items.map(function (item) {
        return item.offsetLeft - items[0].offsetLeft;
    });
}

// left(px)와 가장 가까운 칸의 번호를 구합니다.
function getNearest(track, left) {
    const gaps = getLefts(track).map(function (itemLeft) {
        return Math.abs(itemLeft - left);
    });
    return gaps.indexOf(Math.min(...gaps));
}

function goTo(track, index) {
    track.scrollTo({
        left: getLefts(track)[index],
        behavior: reduceMotion.matches ? "auto" : "smooth",
    });
}

// 터치는 브라우저가 알아서 넘겨 주므로, 마우스로 끌 때만 직접 움직입니다.
function enableDrag(track) {
    let isDown = false;
    let isMoved = false;
    let startX = 0;
    let startLeft = 0;
    let snapTimer = 0;

    track.addEventListener("pointerdown", function (event) {
        if (event.pointerType !== "mouse" || event.button !== 0) {
            return;
        }
        clearTimeout(snapTimer);
        isDown = true;
        isMoved = false;
        startX = event.clientX;
        startLeft = track.scrollLeft;
    });

    window.addEventListener("pointermove", function (event) {
        if (!isDown) {
            return;
        }
        const distance = event.clientX - startX;
        if (Math.abs(distance) > 5) {
            isMoved = true;
            track.classList.add("is-dragging");
        }
        if (isMoved) {
            track.scrollLeft = startLeft - distance;
        }
    });

    function endDrag(event) {
        if (!isDown) {
            return;
        }
        isDown = false;

        // 끌던 방향으로 조금 더 간 위치에서 가장 가까운 칸으로 이동합니다.
        if (isMoved) {
            const extra = (startX - event.clientX) * 0.4;
            goTo(track, getNearest(track, track.scrollLeft + extra));
        }

        // 이동이 끝난 뒤 자석 효과를 다시 켭니다.
        snapTimer = setTimeout(function () {
            track.classList.remove("is-dragging");
        }, 600);

        // 바로 뒤따르는 click까지만 막습니다.
        setTimeout(function () {
            isMoved = false;
        }, 0);
    }

    window.addEventListener("pointerup", endDrag);
    window.addEventListener("pointercancel", endDrag);

    // 링크를 끌 때 나타나는 브라우저 기본 동작을 막습니다.
    track.addEventListener("dragstart", function (event) {
        event.preventDefault();
    });

    // 끌기를 마쳤을 때 링크로 이동하지 않게 합니다.
    track.addEventListener("click", function (event) {
        if (isMoved) {
            event.preventDefault();
        }
    });
}

[heroTrack, newsTrack, dealList].forEach(enableDrag);

/* ---------- 1. 메인 배너: 자동 넘김, 다음, 정지 ---------- */

let heroTimer = 0;
let isHeroPaused = reduceMotion.matches;
let isHeroHovered = false;

function showNextHero() {
    const current = getNearest(heroTrack, heroTrack.scrollLeft);
    goTo(heroTrack, (current + 1) % heroTrack.children.length);
}

// 다음 배너까지의 시간을 처음부터 다시 셉니다.
function restartHero() {
    clearTimeout(heroTimer);
    if (isHeroPaused || isHeroHovered || document.hidden) {
        return;
    }
    heroTimer = setTimeout(showNextHero, HERO_DELAY);
}

function updateHeroToggle() {
    heroToggle.textContent = isHeroPaused ? "▶" : "❚❚";
    heroToggle.setAttribute("aria-label", isHeroPaused ? "배너 자동 넘김 시작" : "배너 자동 넘김 정지");
}

heroTrack.addEventListener("scroll", function () {
    heroCurrent.textContent = getNearest(heroTrack, heroTrack.scrollLeft) + 1;
    restartHero();
}, { passive: true });

heroNext.addEventListener("click", showNextHero);

heroToggle.addEventListener("click", function () {
    isHeroPaused = !isHeroPaused;
    updateHeroToggle();
    restartHero();
});

// 마우스를 올려 읽는 동안에는 넘기지 않습니다. (터치는 제외)
heroTrack.addEventListener("pointerenter", function (event) {
    isHeroHovered = event.pointerType === "mouse";
    restartHero();
});

heroTrack.addEventListener("pointerleave", function () {
    isHeroHovered = false;
    restartHero();
});

document.addEventListener("visibilitychange", restartHero);

updateHeroToggle();
restartHero();

/* ---------- 2. 쇼핑 소식: 넘기기와 점 버튼 ---------- */

newsTrack.addEventListener("scroll", function () {
    const current = getNearest(newsTrack, newsTrack.scrollLeft);
    dots.forEach(function (dot, index) {
        dot.classList.toggle("is-active", index === current);
        dot.setAttribute("aria-current", String(index === current));
    });
}, { passive: true });

dots.forEach(function (dot, index) {
    dot.addEventListener("click", function () {
        goTo(newsTrack, index);
    });
});

/* ---------- 3. 쿠폰 받기 (서버 연결 전 임시 동작) ---------- */

let toastTimer = 0;

function showToast(message) {
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
        toast.classList.remove("is-visible");
    }, 2000);
}

coupon.addEventListener("click", function () {
    if (coupon.classList.contains("is-received")) {
        showToast("이미 받은 쿠폰입니다.");
        return;
    }
    coupon.classList.add("is-received");
    couponTitle.textContent = "웰컴 쿠폰 받기 완료";
    couponPlus.textContent = "✓";
    showToast("웰컴 쿠폰을 받았습니다.");
});

/* ---------- 4. 브랜드 스토리 탭 ---------- */

// 클릭한 탭에만 is-active 클래스를 붙이고, 같은 순서의 내용을 보여 줍니다.
storyTabs.forEach(function (tab, tabIndex) {
    tab.addEventListener("click", function () {
        storyTabs.forEach(function (item, index) {
            item.classList.toggle("is-active", index === tabIndex);
            item.setAttribute("aria-selected", String(index === tabIndex));
            storyPanels[index].hidden = index !== tabIndex;
        });
    });
});

/* ---------- 5. 공지사항: + 버튼으로 모두 펼치기 ---------- */

// 공지 하나를 펼치는 동작은 details 태그가 처리합니다.
function isAllNoticeOpen() {
    return [...noticeItems].every(function (item) {
        return item.open;
    });
}

noticeMore.addEventListener("click", function () {
    const willOpen = !isAllNoticeOpen();
    noticeItems.forEach(function (item) {
        item.open = willOpen;
    });
});

noticeItems.forEach(function (item) {
    item.addEventListener("toggle", function () {
        const isAllOpen = isAllNoticeOpen();
        noticeMore.textContent = isAllOpen ? "−" : "+";
        noticeMore.setAttribute("aria-label", isAllOpen ? "공지 모두 접기" : "공지 모두 펼치기");
        noticeMore.setAttribute("aria-expanded", String(isAllOpen));
    });
});

/* ---------- 6. 검색, 장바구니, 메뉴 창 열고 닫기 ---------- */

sheetOpeners.forEach(function (button) {
    button.addEventListener("click", function () {
        document.querySelector(button.dataset.target).showModal();
    });
});

sheets.forEach(function (sheet) {
    sheet.querySelector(".sheet-close").addEventListener("click", function () {
        sheet.close();
    });

    // 창 바깥의 어두운 부분을 누르면 닫습니다.
    sheet.addEventListener("click", function (event) {
        const box = sheet.getBoundingClientRect();
        const isOutside = event.clientY < box.top || event.clientX < box.left || event.clientX > box.right;
        if (event.target === sheet && isOutside) {
            sheet.close();
        }
    });
});

/* ---------- 7. 검색: 이 페이지의 특가 상품과 카테고리에서 찾기 ---------- */

searchInput.addEventListener("input", function () {
    const keyword = searchInput.value.trim().toLowerCase();
    searchList.replaceChildren();

    if (keyword === "") {
        searchMessage.textContent = "";
        return;
    }

    const found = [...searchTargets].filter(function (target) {
        return target.textContent.toLowerCase().includes(keyword);
    });

    found.forEach(function (target) {
        const link = document.createElement("a");
        link.className = "menu-link";
        link.href = target.closest("a").href;
        link.textContent = target.textContent.trim();
        searchList.append(link);
    });

    searchMessage.textContent = found.length > 0 ? `검색 결과 ${found.length}개` : "검색 결과가 없습니다.";
});

/* ---------- 8. 장바구니: 수량 변경과 삭제 ---------- */

function updateCart() {
    let total = 0;

    // 삭제한 상품은 빼고, 지금 화면에 남아 있는 상품만 셉니다.
    document.querySelectorAll(".cart-item").forEach(function (item) {
        const count = Number(item.querySelector(".qty-num").textContent);
        item.querySelector(".qty-minus").disabled = count <= 1;
        total += count;
    });

    cartCount.textContent = total;
    cartCount.hidden = total === 0;
    cartEmpty.hidden = total > 0;
    cartButton.setAttribute("aria-label", `장바구니, ${total}개`);
}

cartItems.forEach(function (item) {
    const number = item.querySelector(".qty-num");

    function changeCount(amount) {
        number.textContent = Number(number.textContent) + amount;
        updateCart();
    }

    item.querySelector(".qty-minus").addEventListener("click", function () {
        changeCount(-1);
    });

    item.querySelector(".qty-plus").addEventListener("click", function () {
        changeCount(1);
    });

    item.querySelector(".qty-remove").addEventListener("click", function () {
        item.remove();
        updateCart();
    });
});

updateCart();
