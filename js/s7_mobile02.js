// 노엘마켓 모바일 크리스마스 용품
// CSS 선택자로만 DOM 요소를 선택합니다.
const tabs = document.querySelectorAll(".tab");
const chips = document.querySelectorAll(".chip");
const likeButtons = document.querySelectorAll(".like-btn");

// 목록에서 클릭한 요소에만 is-active 클래스를 붙입니다.
function setActive(items, target) {
    items.forEach(function (item) {
        item.classList.remove("is-active");
    });
    target.classList.add("is-active");
}

// 1. 개별 용품 / 기프트 세트 탭
tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
        setActive(tabs, tab);
        tabs.forEach(function (item) {
            item.setAttribute("aria-selected", item === tab ? "true" : "false");
        });
    });
});

// 2. 분류 칩
chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
        setActive(chips, chip);
    });
});

// 3. 찜하기: 누를 때마다 켜고 끕니다.
likeButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const liked = button.classList.toggle("is-liked");
        button.setAttribute("aria-pressed", liked ? "true" : "false");
    });
});
