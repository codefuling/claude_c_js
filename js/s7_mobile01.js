// 노엘마켓 모바일 메인
// CSS 선택자로만 DOM 요소를 선택합니다.
const storyTabs = document.querySelectorAll(".story-tab");

// 브랜드 스토리 탭: 클릭한 탭에만 is-active 클래스를 붙입니다.
storyTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
        storyTabs.forEach(function (item) {
            item.classList.remove("is-active");
        });
        tab.classList.add("is-active");
    });
});
